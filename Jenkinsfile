pipeline {
    agent any

    parameters {
        string(name: 'DOCKER_REGISTRY', defaultValue: 'docker.io', description: 'Docker registry URL')
        string(name: 'IMAGE_NAME', defaultValue: 'saucelab-tests', description: 'Docker image name')
        string(name: 'IMAGE_TAG', defaultValue: 'latest', description: 'Docker image tag')
    }

    environment {
        DOCKER_IMAGE = "${params.DOCKER_REGISTRY}/${params.IMAGE_NAME}:${params.IMAGE_TAG}"
        TEST_RESULTS_DIR = 'test-results'
        PATH = "/usr/local/bin:${env.PATH}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo "Repository checked out successfully"
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    echo "Building Docker image: ${DOCKER_IMAGE}"
                    sh 'docker build -t ${DOCKER_IMAGE} .'
                }
            }
        }

        stage('Run Tests in Docker') {
            steps {
                script {
                    echo "Running tests in Docker container"
                    sh '''
                        docker run --rm \
                            -v ${WORKSPACE}/test-results:/app/test-results \
                            ${DOCKER_IMAGE}
                    '''
                }
            }
        }

        stage('Publish Test Results') {
            steps {
                script {
                    echo "Publishing test results"
                    // Publish JUnit results
                    junit testResults: '${TEST_RESULTS_DIR}/**/*.xml', 
                          allowEmptyResults: true,
                          testDataPublishers: [[$class: 'AttachmentPublisher']]
                    
                    // Archive HTML report
                    publishHTML([
                        reportDir: '${TEST_RESULTS_DIR}/playwright-report',
                        reportFiles: 'index.html',
                        reportName: 'Playwright Test Report'
                    ])
                }
            }
        }

        stage('Push Image (Optional)') {
            when {
                branch 'main'
            }
            steps {
                script {
                    echo "Pushing Docker image to registry"
                    sh '''
                        echo "Note: Configure Docker credentials in Jenkins for actual push"
                        # docker login -u ${DOCKER_USERNAME} -p ${DOCKER_PASSWORD} ${params.DOCKER_REGISTRY}
                        # docker push ${DOCKER_IMAGE}
                    '''
                }
            }
        }

        stage('Cleanup') {
            steps {
                script {
                    echo "Cleaning up Docker images"
                    sh 'docker rmi ${DOCKER_IMAGE} || true'
                }
            }
        }
    }

    post {
        always {
            echo "Pipeline execution completed"
            cleanWs()
        }
        success {
            echo "All tests passed successfully!"
        }
        failure {
            echo "Tests failed. Check the report for details."
        }
    }
}
