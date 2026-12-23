// Run from the Pages checkout with the locally compiled preview as the argument.
// This script never fetches a release, changes the binary or publishes anything.
import {readFileSync,writeFileSync} from "node:fs"
import {fileURLToPath} from "node:url"
import {join,resolve} from "node:path"
import {createHash} from "node:crypto"
import assert from "node:assert/strict"

const root=fileURLToPath(new URL("../",import.meta.url))
const read=file=>readFileSync(join(root,file))
const digest=data=>createHash("sha256").update(data).digest("hex")
const {version,sha256}=JSON.parse(read("tester-release.json"))
assert.match(version,/^\d+\.\d+\.\d+$/)
assert.equal(digest(read("ByteBridge-Setup.exe")),sha256,"Unexpected installer")
const sums=read("tester-sha256.txt").toString()
const entry=/^([0-9a-f]{64})  index\.html$/gm
const rows=[...sums.matchAll(entry)]
assert.equal(rows.length,1)
const old=read("index.html")
assert.equal(rows[0][1],digest(old),"The existing page has local edits")
const path=resolve(process.argv[2]||"")
assert.notEqual(path,resolve(root,"index.html"))
const source=readFileSync(path,"utf8")
const marker=/(ByteBridge-Setup\.exe\?v=|Windows 10\/11 x64 · |Обновите тестер до версии |обновите тестер до )(\d+\.\d+\.\d+)/g
const links=s=>[...s.matchAll(marker)].map(m=>m[1]).sort()
assert.deepEqual(links(source),links(old.toString()),"Check installer links before changing their count")
assert.ok(links(source).includes("Windows 10/11 x64 · "))
assert.ok(source.includes("bytebridge-account-origin")&&source.includes("bytebridge.local-demo.sqlite"))
let next=source.replace(marker,(_,label)=>label+version)
const account=process.env.BB_ACCOUNT_ORIGIN
if(account){
 const url=new URL(account)
 assert.ok(url.protocol==="https:"&&url.origin===account,"Expected a bare HTTPS origin without a trailing slash")
 next=next.replace("<head>",'<head>\n<meta name="bytebridge-account-origin" content="'+url.origin+'">')
}
const sum=digest(next)
writeFileSync(join(root,"index.html"),next)
writeFileSync(join(root,"tester-sha256.txt"),sums.replace(entry,sum+"  index.html"))
console.log("Pages preview",sum,"Installer",version,account?"account link enabled":"offline demo")
