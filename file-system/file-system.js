const fs = require("fs")

const readFile = (file_name) => {
  return JSON.parse(fs.readFileSync("./data/" + file_name, "utf-8"))
}

module.exports = {
  readFile
}