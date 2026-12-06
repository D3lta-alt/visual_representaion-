/* Nepali (BS) month lengths. Verified against two independent date libraries for 2078-2084 BS.
   Later years are not included because the two sources disagree. Add a new year here once the
   official calendar is published (see docs/MAINTENANCE_GUIDE.md). */
export const FIRST=2078,LAST=2084;
const D={
2078:[31,31,31,32,31,31,30,29,30,29,30,30],
2079:[31,31,32,31,31,31,30,29,30,29,30,30],
2080:[31,32,31,32,31,30,30,30,29,29,30,30],
2081:[31,32,31,32,31,30,30,30,29,30,29,31],
2082:[31,31,32,31,31,31,30,29,30,29,30,30],
2083:[31,31,32,31,31,31,30,29,30,29,30,30],
2084:[31,31,32,31,31,30,30,30,29,30,30,30]};
const EPOCH=Date.UTC(2021,3,14); /* 1 Baisakh 2078 BS = 14 April 2021 AD */
const total=y=>D[y].reduce((a,b)=>a+b,0);
export const inRange=y=>y>=FIRST&&y<=LAST;
export const monthLen=(y,m)=>D[y][m-1];
/* Returns a Date at UTC midnight of the AD day for a BS date. */
export function bsToAd(y,m,d){let n=0;for(let i=FIRST;i<y;i++)n+=total(i);for(let i=0;i<m-1;i++)n+=D[y][i];return new Date(EPOCH+(n+d-1)*864e5)}
/* Takes AD year, month (1-12), day. Returns {y,m,d} in BS, or null if outside the supported years. */
export function adToBs(Y,M,Dd){let n=Math.round((Date.UTC(Y,M-1,Dd)-EPOCH)/864e5);if(n<0)return null;
for(let y=FIRST;y<=LAST;y++){const t=total(y);if(n<t){let m=0;while(n>=D[y][m]){n-=D[y][m];m++}return{y,m:m+1,d:n+1}}n-=t}return null}
