@Library('maxoperf@v1') _

pipeline {
  agent any
  stages {
    stage('Load test') {
      steps {
        maxoperfRun(credentialsId: 'maxoperf-api-key',
                    accountId: 'acn-6e7159c238',
                    projectId: 'prj-070587bf73',
                    paths: '.maxoperf/tests/smoke.yml')
      }
    }
  }
}
