#!/usr/bin/env node

const shell = require("shelljs");

const isWin = process.platform === "win32";

const messageMac = shell.exec("whoami");

const messageWin32 = ``;

const command = isWin ? `` : `chmod 0700 '/usr/local/var/run/watchman/${messageMac}-state'`.replace(/(\r\n|\n|\r)/gm, "");

function automation() {
  shell.exec(command);
}

automation();
