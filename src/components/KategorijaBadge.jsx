import {
    FaLeaf, FaNewspaper, FaRecycle, FaWineBottle,
    FaPlug, FaHardHat, FaCog, FaTrash, FaBiohazard
} from 'react-icons/fa'
import { KATEGORIJA_CONFIG } from '../constants'

const IKONE = {
    FaLeaf,
    FaNewspaper,
    FaRecycle,
    FaWineBottle,
    FaPlug,
    FaHardHat,
    FaCog,
    FaTrash,
    FaBiohazard
}

export default function KategorijaBadge({ kategorija }) {
    const config = KATEGORIJA_CONFIG[kategorija] || { ikona: 'FaTrash', boja: '#495057', pozadina: '#dee2e6' }
    const Ikona = IKONE[config.ikona]

    return (
        <span
            className="kategorija-badge"
            style={{ backgroundColor: config.pozadina, color: config.boja }}
        >
            {Ikona && <Ikona size={13} />}
            {kategorija}
        </span>
    )
}
