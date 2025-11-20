let scope = 5;

while (scope > 0) {
  console.log(`Task Remaining: ${scope}`);
  scope--;
}

// Commands:
// docker build -t dockertest .
// docker images
// docker run (folder name - lower case)
// docker images
// docker tag (image id from docker images command) alifran/(folder name - lower case)
// docker images
// docker push alifran/(folder name - lower case)
// docker run alifran/(folder name - lower case)

// From other computer
// docker pull alifran/(folder name - lower case)
// docker run alifran/(folder name - lower case)
