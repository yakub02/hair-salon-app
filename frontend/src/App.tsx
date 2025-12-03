import { useState } from 'react'
import './App.css'

interface Service {
  id: number
  name: string
  duration: string
  price: string
  description: string
  icon: string
}

interface TimeSlot {
  time: string
  available: boolean
}

const services: Service[] = [
  { id: 1, name: 'Dámský střih', duration: '45 min', price: '800 Kč', description: 'Profesionální střih s konzultací', icon: '✂️' },
  { id: 2, name: 'Pánský střih', duration: '30 min', price: '450 Kč', description: 'Klasický nebo moderní střih', icon: '💈' },
  { id: 3, name: 'Barvení', duration: '90 min', price: '1500 Kč', description: 'Kompletní barvení vlasů', icon: '🎨' },
  { id: 4, name: 'Melír', duration: '120 min', price: '2000 Kč', description: 'Melírování s ošetřením', icon: '✨' },
  { id: 5, name: 'Trvalá', duration: '120 min', price: '1800 Kč', description: 'Trvalá ondulace', icon: '🌀' },
  { id: 6, name: 'Keratinové ošetření', duration: '180 min', price: '3500 Kč', description: 'Hloubkové vyhlazení vlasů', icon: '💎' },
]

const timeSlots: TimeSlot[] = [
  { time: '09:00', available: true },
  { time: '09:30', available: true },
  { time: '10:00', available: false },
  { time: '10:30', available: true },
  { time: '11:00', available: true },
  { time: '11:30', available: false },
  { time: '13:00', available: true },
  { time: '13:30', available: true },
  { time: '14:00', available: true },
  { time: '14:30', available: false },
  { time: '15:00', available: true },
  { time: '15:30', available: true },
  { time: '16:00', available: true },
  { time: '16:30', available: true },
]

function App() {
  const [step, setStep] = useState<'service' | 'time' | 'details' | 'confirmation'>('service')
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0])
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service)
    setStep('time')
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
    setStep('details')
  }

  const handleBooking = () => {
    setStep('confirmation')
  }

  const resetBooking = () => {
    setStep('service')
    setSelectedService(null)
    setSelectedTime('')
    setCustomerName('')
    setCustomerEmail('')
    setCustomerPhone('')
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header liquid-glass">
        <div className="header-content">
          <h1 className="logo-text">
            <span className="logo-icon">💇</span>
            Salon Elegance
          </h1>
          <div className="header-nav">
            <button className="nav-btn">O nás</button>
            <button className="nav-btn">Služby</button>
            <button className="nav-btn active">Rezervace</button>
            <button className="nav-btn">Kontakt</button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* Progress Bar */}
        <div className="progress-container liquid-glass">
          <div className="progress-steps">
            <div className={`progress-step ${step === 'service' ? 'active' : ''} ${['time', 'details', 'confirmation'].includes(step) ? 'completed' : ''}`}>
              <div className="step-circle">1</div>
              <span className="step-label">Služba</span>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${step === 'time' ? 'active' : ''} ${['details', 'confirmation'].includes(step) ? 'completed' : ''}`}>
              <div className="step-circle">2</div>
              <span className="step-label">Termín</span>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${step === 'details' ? 'active' : ''} ${step === 'confirmation' ? 'completed' : ''}`}>
              <div className="step-circle">3</div>
              <span className="step-label">Údaje</span>
            </div>
          </div>
        </div>

        {/* Step 1: Service Selection */}
        {step === 'service' && (
          <div className="step-content fade-in">
            <h2 className="section-title">Vyberte službu</h2>
            <div className="services-grid">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="service-card liquid-glass"
                  onClick={() => handleServiceSelect(service)}
                >
                  <div className="service-icon">{service.icon}</div>
                  <h3 className="service-name">{service.name}</h3>
                  <p className="service-description">{service.description}</p>
                  <div className="service-details">
                    <span className="service-duration">⏱️ {service.duration}</span>
                    <span className="service-price">{service.price}</span>
                  </div>
                  <button className="select-btn">Vybrat</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Time Selection */}
        {step === 'time' && selectedService && (
          <div className="step-content fade-in">
            <button className="back-btn" onClick={() => setStep('service')}>
              ← Zpět
            </button>
            <h2 className="section-title">Vyberte termín</h2>

            <div className="selected-service-preview liquid-glass">
              <span className="preview-icon">{selectedService.icon}</span>
              <div className="preview-details">
                <h4>{selectedService.name}</h4>
                <p>{selectedService.duration} • {selectedService.price}</p>
              </div>
            </div>

            <div className="date-picker liquid-glass">
              <label>Datum:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="time-slots-grid">
              {timeSlots.map((slot) => (
                <button
                  key={slot.time}
                  className={`time-slot liquid-glass ${!slot.available ? 'disabled' : ''} ${selectedTime === slot.time ? 'selected' : ''}`}
                  onClick={() => slot.available && handleTimeSelect(slot.time)}
                  disabled={!slot.available}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Customer Details */}
        {step === 'details' && (
          <div className="step-content fade-in">
            <button className="back-btn" onClick={() => setStep('time')}>
              ← Zpět
            </button>
            <h2 className="section-title">Vaše údaje</h2>

            <div className="booking-summary liquid-glass">
              <div className="summary-item">
                <span className="summary-label">Služba:</span>
                <span className="summary-value">{selectedService?.name}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Datum:</span>
                <span className="summary-value">{new Date(selectedDate).toLocaleDateString('cs-CZ')}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Čas:</span>
                <span className="summary-value">{selectedTime}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Cena:</span>
                <span className="summary-value price">{selectedService?.price}</span>
              </div>
            </div>

            <form className="booking-form liquid-glass" onSubmit={(e) => { e.preventDefault(); handleBooking(); }}>
              <div className="form-group">
                <label>Jméno a příjmení *</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Jan Novák"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="jan.novak@email.cz"
                  required
                />
              </div>
              <div className="form-group">
                <label>Telefon *</label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+420 123 456 789"
                  required
                />
              </div>
              <button type="submit" className="submit-btn">
                Potvrdit rezervaci
              </button>
            </form>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 'confirmation' && (
          <div className="step-content fade-in">
            <div className="confirmation-container liquid-glass">
              <div className="success-icon">✓</div>
              <h2 className="confirmation-title">Rezervace potvrzena!</h2>
              <p className="confirmation-message">
                Děkujeme za vaši rezervaci. Potvrzení jsme vám odeslali na email.
              </p>

              <div className="confirmation-details">
                <div className="detail-row">
                  <span className="detail-label">Služba:</span>
                  <span className="detail-value">{selectedService?.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Datum:</span>
                  <span className="detail-value">{new Date(selectedDate).toLocaleDateString('cs-CZ')}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Čas:</span>
                  <span className="detail-value">{selectedTime}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Jméno:</span>
                  <span className="detail-value">{customerName}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{customerEmail}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Telefon:</span>
                  <span className="detail-value">{customerPhone}</span>
                </div>
              </div>

              <button className="new-booking-btn" onClick={resetBooking}>
                Nová rezervace
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Salon Elegance • Made with Apple Design & Liquid Glass</p>
      </footer>
    </div>
  )
}

export default App
