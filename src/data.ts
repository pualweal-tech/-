export const ASSET='./assets/';
export const pictures={hero:ASSET+'hero-temple.jpg',map:ASSET+'datong-map.jpg',carvings:ASSET+'04c7fad501674580f9f550c41b74edd1.jpg',cave:ASSET+'0adb3ed794717f2ecd8f0e73e4ca133b.jpg',buddha:ASSET+'7e7df3e93e9a4d40416f15fe6a98ae50.jpg',street:ASSET+'84e084592a54d881434fe6b0d54ecc81.jpg',temple:ASSET+'d15c1154e6281c8cfd0d8c5f377b2079.jpg',tower:ASSET+'de83d06987cf6438c5facd6262292d23.jpg',hiker:ASSET+'33c949a8d9d45a62b67c26044f40447f.jpg'};
export const chapters=[
{title:'石窟里的时光',location:'石窟寻访',image:pictures.carvings,text:'走近石壁上的一尊尊造像。把眼前的细节与当时的心情，一起留在这段行程里。'},
{title:'街巷里的日常',location:'古城漫步',image:pictures.street,text:'拐进一条没有计划的小巷。屋檐下的光、街角的声音，都是地方生活的注脚。'},
{title:'山崖上的相遇',location:'浑源 · 悬空寺',image:pictures.temple,text:'在山崖前停下脚步，抬头看木构与岩壁相依。让一段影像，替你记住此刻的仰望。'},
{title:'旅途中的我们',location:'山野之间',image:pictures.hiker,text:'风景之外，也别忘了记录同行的人。日后重看，最鲜活的往往是这些自在的瞬间。'}];

export const previewImage = (src: string) => src.replace('/assets/', '/assets/album-previews/').replace(/\.jpg$/, '.webp');

const filmWidths = [[720, 1250], [482, 686], [541, 820], [540, 820]];
export const filmSizes = (index: number) => index === 0 ? 'min(870px, 100vh)' : 'min(490px, 62vh)';
export function filmImages(index: number) {
  const small = previewImage(chapters[index].image);
  const large = small.replace('/album-previews/', '/film-previews/');
  return { src: small, srcSet: small + ' ' + filmWidths[index][0] + 'w, ' + large + ' ' + filmWidths[index][1] + 'w' };
}

export function prepareImage(src: string, srcset = '', sizes = '') {
  const image = new Image();
  image.decoding = 'async';
  image.sizes = sizes;
  image.srcset = srcset;
  image.src = src;
  void image.decode().catch(() => {});
}
