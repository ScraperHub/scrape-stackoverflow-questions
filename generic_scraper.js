const { CrawlingAPI } = require('crawlbase');
const fs = require('fs');

const NORMAL_TOKEN = '<Normal requests token>';
const URL = 'https://stackoverflow.com/questions/tagged/javascript';

const api = new CrawlingAPI({ token: NORMAL_TOKEN });
api.get(URL, { autoparse: true }).then(response => {
  if (response.statusCode === 200) {
    const jsonBody = JSON.parse(response.body);
    const prettyJson = JSON.stringify(jsonBody, null, 2)
    console.log(prettyJson);
    fs.writeFileSync('sample-generic-scraper-output.json', prettyJson, 'utf8');
  } else {
    console.log('Request failed with status:', response.statusCode);
  }
}).catch(error => {
  console.error('API request failed:', error);
});
