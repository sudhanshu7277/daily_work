1) .\gradlew.bat clean

2) .\gradlew.bat bootRun --args="--spring.profiles.active=local"

3) Get-ChildItem env: | Select-String -Pattern "keystore"


status:
api:
  url: http://localhost:9999