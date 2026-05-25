import { IME_APLIKACIJE } from '../constants'

export default function Home() {
    return (
        <div style={{ textAlign: 'center', maxWidth: '960px', margin: '40px auto' }}>
            <h2 style={{ marginBottom: '24px', color: '#2d6a4f', fontFamily: 'Trebuchet MS, sans-serif', fontWeight: 700 }}>
                {IME_APLIKACIJE}
            </h2>
            <img
                src="/zbrinime.png"
                alt="ZbriniMe — jer priroda nema zamjenu"
                className="hero-slika"
                style={{ width: '100%', borderRadius: '8px' }}
            />
        </div>
    )
}
