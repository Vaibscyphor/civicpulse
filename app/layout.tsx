import type {Metadata} from 'next';import './globals.css';import 'leaflet/dist/leaflet.css';
export const metadata:Metadata={title:'CivicPulse Pune | Resolve together',description:'Track, report and resolve civic issues across Pune.',manifest:'/manifest.json'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
