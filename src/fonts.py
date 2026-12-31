from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as inst
from fontTools import subset
U=list(range(0x20,0x7f))+list(range(0xa0,0x180))+list(range(0x218,0x21c))+list(range(0x1e80,0x1e86))+[0x1e9e,0x2013,0x2014,0x2018,0x2019,0x201c,0x201d,0x2022,0x2026,0x20ac,0xd7]
def go(src,out,ax):
    f=TTFont(src)
    if ax: f=inst(f,ax)
    o=subset.Options();o.layout_features=['kern'];o.hinting=False;o.name_IDs=[0,1,2,13,14];o.notdef_outline=True
    s=subset.Subsetter(o);s.populate(unicodes=U);s.subset(f)
    if 'GSUB' in f: del f['GSUB']
    f.save('site/'+out)
    print(out,len(open('site/'+out,'rb').read()),[k for k in f['fvar'].axes] if 'fvar' in f else '')
go('fonts/BodoniModa.ttf','bod.ttf',{'opsz':12,'wght':440})
go('fonts/BodoniModa-Italic.ttf','bodi.ttf',{'opsz':12,'wght':430})
go('fonts/Figtree.ttf','fig.ttf',{'wght':500})
go('fonts/Figtree.ttf','figb.ttf',{'wght':650})
go('fonts/PinyonScript-Regular.ttf','pin.ttf',None)
