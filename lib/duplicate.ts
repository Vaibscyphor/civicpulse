import {Ticket} from './seed';
export function findDuplicate(tickets:Ticket[],lat:number,lng:number,category:string){return tickets.find(t=>t.category===category&&t.status!=='VERIFIED_CLOSED'&&distance(lat,lng,t.lat,t.lng)<=50)}
function distance(a:number,b:number,c:number,d:number){const r=6371000,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180;return 2*r*Math.asin(Math.sqrt(Math.sin(x/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)**2))}
