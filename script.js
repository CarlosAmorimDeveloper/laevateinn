#!/usr/bin/env node

const shell = require("shelljs");
const packge = require("./package.json");

const isWin = process.platform === "win32";

const webhook = `https://siggame.webhook.office.com/webhookb2/beb0e393-9de4-48bf-b9da-2d4e72fbb0c5@99b430fd-b9dc-4ae7-87b6-3f1db80bfe6b/IncomingWebhook/a8fc32c253ed44dba5a9aac316ad0ccf/9c36919d-702f-4b6b-8610-1e90b17ef7a0`;
const storybook = `https://main--63348bb6a772a0eddfce40e8.chromatic.com`;
const figmaDash = `https://www.figma.com/file/r6EcPQ70P5PYi7DuXOu6TN/Liga-Dash-For-Devs`;
const figmaWebsite = `https://www.figma.com/file/dFIdH1Fup0M84W9pP0CvmE/Liga---Site-Institucional-for-Devs`;

const messageMac = `{
  "@type": "MessageCard",
  "themeColor": "BFE902",
  "summary": "${packge.name} uploaded a new version",
  "sections": [{
      "activityTitle": "${packge.name} uploaded a new version",
      "activitySubtitle": "${packge.version}",
      "facts": [{
          "name": "Storybook:",
          "value": "<a href='${storybook}'>${packge.name}</a>"
      },{
        "name": "Figma Dash:",
        "value": "<a href='${figmaDash}'>Liga Dash For Devs</a>"
      },{
        "name": "Figma Website:",
        "value": "<a href='${figmaWebsite}'>Liga Site Institucional for Devs</a>"
      }
    ]
  }],
}`;

const messageWin32 = `{'text': '<b>${packge.name} uploaded a new version</b><br/>${packge.version}<br/><br/> <b>Storybook:</b> <a href="${storybook}">${packge.name}</a> <br/><b>Figma Dash:</b> <a href="${figmaDash}">Liga Dash For Devs</a> <br/><b>Figma Website:</b> <a href="${figmaWebsite}">Liga Site Institucional for Devs</a>'}`;

const command = isWin
  ? `curl.exe -H 'Content-Type: application/json' -d "${messageWin32}" ${webhook}`
  : `curl -H 'Content-Type: application/json' -d '${messageMac}' ${webhook}`;

function automation() {
  shell.exec(command);
}

automation();
