import {ResourceManager} from '@/components/admin/resource-manager';
export default function Page(){return <><span className="eyebrow">Gestión de contenido</span><h2 style={{fontSize:'2rem',letterSpacing:'-.04em'}}>Solicitudes</h2><ResourceManager resource="inquiries" label="Solicitudes" canCreate={false}/></>}
