

//How to Fix It Cleanly (2 Minutes)
//Check git diff package-lock.json in nextgengab-ui:

//Look for rollup-win32-x64-msvc (or any win32 entry) that wasn't on main.

//Better yet, restore package-lock.json from main and update only @citi-icg-179025/payment-flow-reactjs-ui-lib 
// without letting Windows overwrite platform-specific optional dependencies:


git checkout origin/main -- package-lock.json
npm install @citi-icg-179025/payment-flow-reactjs-ui-lib@1.0.6 --no-optional


//Alternative (if npm install on Windows always injects win32):

//Open package-lock.json, search for rollup-win32-x64-msvc, delete that block 
// (and remove it from rollup's optionalDependencies if added), or copy the @rollup/* entries 
// directly from origin/main:package-lock.json.

  //Commit & push to PR #324:

  git add package.json package-lock.json
git commit -m "IS-77859: fix rollup linux platform entries in package-lock.json"
git push