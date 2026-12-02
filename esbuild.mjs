import * as esbuild from 'esbuild'

const args = process.argv.slice(2)
const isDev = args.includes('--watch') || args.includes('dev')

async function run() {
  const ctx = await esbuild.context({
    entryPoints: ['src/**/*.ts'],
    bundle: true,
    outdir: 'dist',
    platform: 'browser',
    target: 'es2020',
    sourcemap: isDev ? 'linked' : true,
    minify: !isDev,
    alias: {
      '@errors': './src/errors'
    }
  })

  if (isDev) {
    await ctx.watch()
    console.log('✅ Dev mode — rebuild automático ao salvar.')
  } else {
    await ctx.rebuild()
    await ctx.dispose()
    console.log('✅ Build minificado → dist/')
  }
}

run().catch(() => process.exit(1))
