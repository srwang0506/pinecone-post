'use strict'
// 在仓库根目录运行 node verify.cjs。构建产物仅保存在内存中，不覆盖现有发布页。
const fs = require('node:fs')
const vm = require('node:vm')
const { createHash } = require('node:crypto')
const release = 'outputs/松果邮局.html'
const check = (ok, message) => { if (!ok) throw new Error(message) }
const text = path => fs.readFileSync(path, 'utf8')
const outputs = new Map()

function build(path) {
  const io = {
    readFileSync: (...args) => fs.readFileSync(...args),
    existsSync: name => fs.existsSync(name),
    mkdirSync: dir => check(dir === 'outputs', '意外的目录 ' + dir),
    writeFileSync(name, value) {
      check(!outputs.has(name), '重复生成 ' + name)
      outputs.set(name, value)
    }
  }
  new vm.Script(text(path), {filename: path}).runInNewContext({
    process: {argv: ['node', path]},
    require(id) {
      check(id === 'fs' || id === 'node:fs', '未知构建依赖 ' + id)
      return io
    }
  }, {timeout: 30000})
}

function verify() {
  check(Number(process.versions.node.split('.')[0]) >= 20, '需要 Node.js 20 或更新版本')
  const hashes = []
  for (let i = 0; i <= 60; i++) {
    const path = 'work/' + i + '.webp'
    const b = fs.readFileSync(path)
    check(b.length >= 30 && b.toString('ascii',0,4) === 'RIFF' &&
      b.readUInt32LE(4) + 8 === b.length && b.toString('ascii',8,12) === 'WEBP' &&
      ['VP8 ', 'VP8L', 'VP8X'].includes(b.toString('ascii',12,16)), 'WebP 文件头或长度异常 ' + path)
    hashes.push(createHash('sha256').update(b.toString('base64')).digest('hex'))
  }
  console.log('通过 · 61 份 WebP 的文件头和长度')
  build('work/v6/make.cjs')
  for (const path of ['work/build.cjs', 'work/game.js', 'work/base.html']) {
    check(outputs.get(path) === text(path), path + ' 与源码不一致，请重新运行 node work/v6/make.cjs')
  }
  const js = outputs.get('work/game.js')
  const html = outputs.get('work/base.html')
  new vm.Script(js, {filename:'work/game.js'})
  check(html.split('__ART__').length === 2 && html.split('<script>').length === 2, '模板的资源占位符或脚本数量异常')
  const source = html + js
  check(!/<(?:script|img|audio|video|iframe|link|source)\b[^>]*\b(?:src|href)\s*=\s*["']?(?!data:|#)[\w./]/i.test(source), '发现未内嵌的 HTML 资源')
  check(!/@import\b|\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(|\burl\(\s*["']?(?:https?:|file:|\/\/|\.\.?\/)/i.test(source), '发现外部样式或网络加载代码')
  console.log('通过 · 源码合并、模板和 JavaScript 语法')
  build('work/build.cjs')
  const page = outputs.get(release)
  check(typeof page === 'string' && page === text(release), '发布页与构建结果不一致，请重新运行 node work/build.cjs')
  check(!page.includes('__ART__') && page.endsWith('</script></body></html>'), '发布页不完整')
  const start = page.indexOf('<script>') + 8
  const end = page.indexOf('</script>', start)
  check(end === page.lastIndexOf('</script>'), '发现提前闭合的脚本')
  new vm.Script(page.slice(start, end), {filename:release})
  let count = 0
  for (const match of page.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)) {
    // 旧存档使用的背景编号 19 与 25 在打包时互换。
    const id = count === 19 ? 25 : count === 25 ? 19 : count
    check(createHash('sha256').update(match[1]).digest('hex') === hashes[id], '内嵌图片与原始文件不符，编号 ' + count)
    count++
  }
  check(count === hashes.length, '内嵌图片数量异常，共 ' + count + ' 张')
  console.log('通过 · 离线发布页、内嵌脚本和全部图片校验')
}

try {
  verify()
} catch (err) {
  console.error('校验失败 · ' + err.message)
  process.exitCode = 1
}
