# Trims the open-licensed fonts to the scripts the app uses. usage: fonts.py <folder of ttf files>
import sys, subprocess, os
D=sys.argv[1]; L='U+0020-007E,U+00A0,U+00D7,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+20B9,U+2212,U+00F7,U+2713'
for src,out,u in [('Baloo2.ttf','baloo.woff2',L+',U+0900-097F,U+200C,U+200D,U+25CC'),('BalooTammudu2.ttf','tammudu.woff2','U+0C00-0C7F,U+200C,U+200D,U+25CC,U+0020-0040'),('Andika.ttf','andika.woff2',L)]:
    subprocess.run([sys.executable,'-m','fontTools.subset',f'{D}/{src}',f'--unicodes={u}','--layout-features=*','--flavor=woff2',f'--output-file=web/fonts/{out}'],check=True); print(out,os.path.getsize(f'web/fonts/{out}'))
