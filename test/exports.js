var test = require('tape')
var SafeBuffer = require('../').Buffer

test('package exports the Buffer API', function (t) {
  t.equal(typeof SafeBuffer, 'function')
  t.equal(typeof SafeBuffer.from, 'function')
  t.equal(typeof SafeBuffer.alloc, 'function')
  t.equal(typeof SafeBuffer.allocUnsafe, 'function')
  t.equal(typeof SafeBuffer.allocUnsafeSlow, 'function')
  t.equal(typeof SafeBuffer.isBuffer, 'function')

  t.end()
})

test('package.json repository url uses git+https', function (t) {
  var pkg = require('../package.json')

  t.equal(pkg.repository.url, 'git+https://github.com/feross/safe-buffer.git')

  t.end()
})
