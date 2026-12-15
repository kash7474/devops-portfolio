pipeline {
  agent any

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Build Docker image') {
      steps { sh 'docker build -t devops-portfolio:${BUILD_NUMBER} .' }
    }
    stage('Verify image') {
      steps { sh 'docker image ls devops-portfolio' }
    }
  }

  post {
    success { echo 'Pipeline finished successfully.' }
    failure { echo 'Pipeline failed. Check the stage logs.' }
  }
}