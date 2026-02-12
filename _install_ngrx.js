const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectDir = __dirname;
process.chdir(projectDir);

try {
  console.log('Installing NgRx packages...');
  const result = execSync('npm install @ngrx/store@19 @ngrx/effects@19 @ngrx/store-devtools@19 --save --legacy-peer-deps', {
    cwd: projectDir,
    encoding: 'utf8',
    timeout: 120000
  });
  console.log(result);

  // Verify
  const pkg = JSON.parse(fs.readFileSync(path.join(projectDir, 'package.json'), 'utf8'));
  const hasNgrx = pkg.dependencies && pkg.dependencies['@ngrx/store'];
  fs.writeFileSync(path.join(projectDir, '_install_result.txt'), hasNgrx ? 'SUCCESS: ' + hasNgrx : 'FAILED');
  console.log('Result:', hasNgrx ? 'SUCCESS' : 'FAILED');
} catch (e) {
  fs.writeFileSync(path.join(projectDir, '_install_result.txt'), 'ERROR: ' + e.message);
  console.error('Error:', e.message);
}
