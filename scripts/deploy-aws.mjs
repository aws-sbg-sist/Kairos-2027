import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const REGION = process.env.AWS_REGION || 'ap-south-1';
const ACCOUNT_ID = process.env.AWS_ACCOUNT_ID || '536258239379';
const S3_BUCKET = process.env.KAIROS_ASSETS_BUCKET || `kairos-2027-assets-${ACCOUNT_ID}-${REGION}`;
const FUNCTION_NAME = process.env.KAIROS_LAMBDA_NAME || 'kairos-2027-web';
const DISTRIBUTION_ID = process.env.KAIROS_CLOUDFRONT_ID || 'E215A3XKGO3MY6';

const ROOT_DIR = process.cwd();
const DEPLOY_DIR = path.join(ROOT_DIR, '.deploy-aws');
const STAGE_DIR = path.join(DEPLOY_DIR, 'lambda-pkg');
const ZIP_PATH = path.join(DEPLOY_DIR, 'lambda.zip');
const SHARP_STAGE = process.env.SHARP_LINUX_STAGE || path.join(DEPLOY_DIR, 'linux-sharp');

const args = new Set(process.argv.slice(2));
const skipBuild = args.has('--skip-build');
const skipS3 = args.has('--skip-s3');
const skipLambda = args.has('--skip-lambda');
const skipInvalidate = args.has('--skip-invalidate');

function run(cmd, cmdArgs, extraEnv = {}) {
  const isWinCmd = process.platform === 'win32' && /\.(cmd|bat)$/i.test(cmd);
  if (isWinCmd) {
    execFileSync('cmd.exe', ['/c', cmd, ...cmdArgs], {
      cwd: ROOT_DIR,
      stdio: 'inherit',
      env: { ...process.env, ...extraEnv },
    });
  } else {
    execFileSync(cmd, cmdArgs, {
      cwd: ROOT_DIR,
      stdio: 'inherit',
      env: { ...process.env, ...extraEnv },
    });
  }
}

function getSharpVersions() {
  const sharpPkgPath = path.join(ROOT_DIR, 'node_modules', 'sharp', 'package.json');
  const sharpPkg = JSON.parse(fs.readFileSync(sharpPkgPath, 'utf-8'));
  return {
    sharpVersion: sharpPkg.version || '0.35.5',
    libvipsVersion: sharpPkg.optionalDependencies?.['@img/sharp-libvips-linux-x64'] || '1.3.4',
  };
}

function ensureLinuxSharp() {
  const { sharpVersion, libvipsVersion } = getSharpVersions();
  const sharpLinuxDir = path.join(SHARP_STAGE, 'node_modules', '@img', 'sharp-linux-x64');
  const libvipsLinuxDir = path.join(SHARP_STAGE, 'node_modules', '@img', 'sharp-libvips-linux-x64');

  if (!fs.existsSync(sharpLinuxDir) || !fs.existsSync(libvipsLinuxDir)) {
    fs.mkdirSync(SHARP_STAGE, { recursive: true });
    console.log(`Installing Linux x64 sharp bindings (${sharpVersion} / libvips ${libvipsVersion})...`);
    const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    run(npmCmd, [
      'install',
      '--prefix',
      SHARP_STAGE,
      '--no-save',
      '--os=linux',
      '--cpu=x64',
      '--force',
      `@img/sharp-linux-x64@${sharpVersion}`,
      `@img/sharp-libvips-linux-x64@${libvipsVersion}`,
    ]);
  }
  return path.join(SHARP_STAGE, 'node_modules', '@img');
}

function buildZipWithUnixPerms(srcDir, outZip) {
  const pyScript = `
import os, sys, zipfile
src = sys.argv[1]
out_zip = sys.argv[2]
with zipfile.ZipFile(out_zip, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
    for root, dirs, files in os.walk(src):
        dirs.sort()
        files.sort()
        for f in files:
            full = os.path.join(root, f)
            rel = os.path.relpath(full, src).replace('\\\\', '/')
            zi = zipfile.ZipInfo(rel)
            zi.create_system = 3
            is_exec = (
                rel == 'run.sh'
                or rel.endswith('.node')
                or '.so' in f
                or rel.startswith('node_modules/.bin/')
            )
            mode = 0o100755 if is_exec else 0o100644
            zi.external_attr = (mode & 0xFFFF) << 16
            with open(full, 'rb') as fp:
                zf.writestr(zi, fp.read())
    # Symlink .next/cache -> /tmp/next-cache inside read-only Lambda /var/task
    cache_link = zipfile.ZipInfo('.next/cache')
    cache_link.create_system = 3
    cache_link.external_attr = (0o120777 & 0xFFFF) << 16
    zf.writestr(cache_link, b'/tmp/next-cache')
print(f'Wrote {out_zip}: {os.path.getsize(out_zip)} bytes')
`.trim();

  const pythonCmd = process.env.PYTHON_BIN || (process.platform === 'win32' ? 'python' : 'python3');
  run(pythonCmd, ['-c', pyScript, srcDir, outZip]);
}

function stageStandalonePackage() {
  const standaloneDir = path.join(ROOT_DIR, '.next', 'standalone');
  if (!fs.existsSync(path.join(standaloneDir, 'server.js'))) {
    throw new Error('.next/standalone/server.js not found. Build with NEXT_OUTPUT_STANDALONE=true first.');
  }

  fs.rmSync(STAGE_DIR, { recursive: true, force: true });
  fs.mkdirSync(STAGE_DIR, { recursive: true });
  fs.cpSync(standaloneDir, STAGE_DIR, { recursive: true });

  // Ensure static assets exist in standalone fallback directory too (1.4 MB)
  const staticSrc = path.join(ROOT_DIR, '.next', 'static');
  const staticDst = path.join(STAGE_DIR, '.next', 'static');
  if (fs.existsSync(staticSrc)) {
    fs.cpSync(staticSrc, staticDst, { recursive: true });
  }

  // Ensure public directory exists in standalone for /api/prospectus & /_next/image
  const publicSrc = path.join(ROOT_DIR, 'public');
  const publicDst = path.join(STAGE_DIR, 'public');
  if (fs.existsSync(publicSrc)) {
    fs.cpSync(publicSrc, publicDst, { recursive: true });
  }

  // Replace win32 sharp binaries with Linux x64 binaries for AWS Lambda
  const imgModulesDst = path.join(STAGE_DIR, 'node_modules', '@img');
  const linuxImgSrc = ensureLinuxSharp();
  if (fs.existsSync(imgModulesDst)) {
    for (const entry of fs.readdirSync(imgModulesDst)) {
      if (entry.includes('win32')) {
        fs.rmSync(path.join(imgModulesDst, entry), { recursive: true, force: true });
      }
    }
    fs.cpSync(path.join(linuxImgSrc, 'sharp-linux-x64'), path.join(imgModulesDst, 'sharp-linux-x64'), {
      recursive: true,
    });
    fs.cpSync(
      path.join(linuxImgSrc, 'sharp-libvips-linux-x64'),
      path.join(imgModulesDst, 'sharp-libvips-linux-x64'),
      { recursive: true }
    );
  }

  // Strip build-only TypeScript compiler if traced into standalone node_modules
  for (const redundantPkg of ['typescript', 'eslint', '@eslint']) {
    fs.rmSync(path.join(STAGE_DIR, 'node_modules', redundantPkg), { recursive: true, force: true });
  }

  // Lambda Web Adapter entry script (strict Unix LF)
  fs.writeFileSync(
    path.join(STAGE_DIR, 'run.sh'),
    '#!/bin/sh\nmkdir -p /tmp/next-cache /tmp/kairos-data\nexec node server.js\n',
    {
      encoding: 'utf8',
      mode: 0o755,
    }
  );

  if (fs.existsSync(ZIP_PATH)) fs.unlinkSync(ZIP_PATH);
  buildZipWithUnixPerms(STAGE_DIR, ZIP_PATH);
}

function syncAssetsToS3() {
  console.log(`Syncing static assets to s3://${S3_BUCKET}...`);
  const staticDir = path.join(ROOT_DIR, '.next', 'static');
  if (fs.existsSync(staticDir)) {
    run('aws', [
      's3',
      'sync',
      staticDir,
      `s3://${S3_BUCKET}/_next/static/`,
      '--region',
      REGION,
      '--delete',
      '--cache-control',
      'public, max-age=31536000, immutable',
    ]);
  }

  const assetsDir = path.join(ROOT_DIR, 'public', 'assets');
  if (fs.existsSync(assetsDir)) {
    run('aws', [
      's3',
      'sync',
      assetsDir,
      `s3://${S3_BUCKET}/assets/`,
      '--region',
      REGION,
      '--delete',
      '--cache-control',
      'public, max-age=31536000, immutable',
    ]);
  }

  const prospectusPath = path.join(ROOT_DIR, 'public', 'assets', 'downloads', 'KAIROS_2027_Sponsorship_Prospectus.pdf');
  if (fs.existsSync(prospectusPath)) {
    run('aws', [
      's3',
      'cp',
      prospectusPath,
      `s3://${S3_BUCKET}/docs/KAIROS_2027_Sponsorship_Prospectus.pdf`,
      '--region',
      REGION,
      '--content-type',
      'application/pdf',
      '--content-disposition',
      'attachment; filename="KAIROS_2027_Sponsorship_Prospectus.pdf"',
      '--cache-control',
      'public, max-age=86400, s-maxage=86400',
    ]);
  }

  const pitchPath = path.join(ROOT_DIR, 'public', 'assets', 'downloads', 'KAIROS_2027_Pitch_Template.pptx');
  if (fs.existsSync(pitchPath)) {
    run('aws', [
      's3',
      'cp',
      pitchPath,
      `s3://${S3_BUCKET}/docs/KAIROS_2027_Pitch_Template.pptx`,
      '--region',
      REGION,
      '--content-type',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      '--cache-control',
      'public, max-age=86400, s-maxage=86400',
    ]);
  }

  for (const [fileName, contentType] of [
    ['favicon.ico', 'image/x-icon'],
    ['og-whatsapp.jpg', 'image/jpeg'],
    ['opengraph-image.png', 'image/png'],
  ]) {
    const filePath = path.join(ROOT_DIR, 'public', fileName);
    if (fs.existsSync(filePath)) {
      run('aws', [
        's3',
        'cp',
        filePath,
        `s3://${S3_BUCKET}/${fileName}`,
        '--region',
        REGION,
        '--content-type',
        contentType,
        '--cache-control',
        'public, max-age=86400, stale-while-revalidate=604800',
      ]);
    }
  }
}

function deployLambdaCode() {
  console.log(`Uploading Lambda package to s3://${S3_BUCKET}/_deploy/lambda.zip...`);
  run('aws', [
    's3',
    'cp',
    ZIP_PATH,
    `s3://${S3_BUCKET}/_deploy/lambda.zip`,
    '--region',
    REGION,
  ]);

  console.log(`Updating AWS Lambda function ${FUNCTION_NAME}...`);
  run('aws', [
    'lambda',
    'update-function-code',
    '--region',
    REGION,
    '--function-name',
    FUNCTION_NAME,
    '--s3-bucket',
    S3_BUCKET,
    '--s3-key',
    '_deploy/lambda.zip',
  ]);

  run('aws', [
    'lambda',
    'wait',
    'function-updated-v2',
    '--region',
    REGION,
    '--function-name',
    FUNCTION_NAME,
  ]);
  console.log(`Lambda function ${FUNCTION_NAME} updated.`);
}

function invalidateCloudFront() {
  console.log(`Invalidating CloudFront distribution ${DISTRIBUTION_ID}...`);
  run('aws', [
    'cloudfront',
    'create-invalidation',
    '--distribution-id',
    DISTRIBUTION_ID,
    '--paths',
    '/*',
  ]);
}

function main() {
  fs.mkdirSync(DEPLOY_DIR, { recursive: true });

  if (!skipBuild) {
    console.log('Running Next.js standalone production build...');
    const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    run(npmCmd, ['run', 'build'], { NEXT_OUTPUT_STANDALONE: 'true' });
  }

  stageStandalonePackage();

  if (!skipS3) {
    syncAssetsToS3();
  }

  if (!skipLambda) {
    deployLambdaCode();
  }

  if (!skipInvalidate) {
    invalidateCloudFront();
  }

  console.log('AWS deployment finished cleanly.');
}

main();
