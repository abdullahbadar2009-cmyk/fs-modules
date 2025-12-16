import fs from "fs"

fs.writeFileSync("text.txt","this is a text for u and its not easy haha")
let data=fs.readFileSync("text.txt","utf-8")
console.log(data)

fs.appendFileSync("text.txt","\n but u can doo it if u are working hard ")

