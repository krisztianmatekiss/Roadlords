// A seal belongs to one producer. Already-deployed units retain that origin
// even if the building is moved, replaced or equipped with a different seal.
export function unitHasBranch(R,u,type,branch,c=R.cityForSide(u.side)){
 return c.seven?!!(u.sevenSourceType===type&&u.sevenSeal?.branch===branch):R.hasBranch(c,type,branch);
}
