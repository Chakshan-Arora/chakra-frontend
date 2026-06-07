pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 15, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    triggers {
        githubPush()
    }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }

        stage('Deploy') {
            when {
                expression { env.GIT_BRANCH == 'origin/master' || env.GIT_BRANCH == 'master' }
            }
            steps {
                sh './scripts/deploy-prod.sh'
            }
        }
    }

    post {
        failure { echo 'Production deploy failed - manual intervention required' }
        always {
            cleanWs(deleteDirs: true, patterns: [
                [pattern: 'node_modules/', type: 'INCLUDE'],
                [pattern: '.next/', type: 'INCLUDE']
            ])
        }
    }
}
