import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import './globals.css';
import {ThemeProvider} from '@/components/layout/theme-provider';
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000';
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:'STIC | Soluciones industriales',template:'%s | STIC'},description:'Ingeniería, fabricación, mecanizado y automatización industrial en Sacaba, Cochabamba, Bolivia.',keywords:['automatización industrial Cochabamba','fabricación de maquinaria Bolivia','mantenimiento industrial','tornería y mecanizado','separadores de aros Bolivia'],openGraph:{type:'website',siteName:'STIC',title:'STIC | Soluciones industriales',description:'Ingeniería, fabricación y tecnología para la industria.',images:[{url:'/images/brand/stic-mark.webp',width:777,height:329,alt:'Logotipo STIC'}]},twitter:{card:'summary_large_image',title:'STIC | Soluciones industriales',description:'Ingeniería, fabricación y tecnología para la industria.'}};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="es" suppressHydrationWarning><body><ThemeProvider>{children}</ThemeProvider></body></html>}
