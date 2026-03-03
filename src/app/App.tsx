import { useState } from 'react';
import { Swords, Users, Trophy, Shield, Flame, Target } from 'lucide-react';
import { BookingTable } from './components/BookingTable';
import { ConfirmBookingPage } from './components/ConfirmBookingPage';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

const heroBg = new URL('../assets/f7c78d7a57d563cc607dc4652b7cecbd629986b3.png', import.meta.url).href;

export type Page = 'home' | 'booking' | 'confirm';

export interface SelectedBooking {
  matchType: string;
  rulesMode: 'rules' | 'no-rules';
  players: number;
}

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedBooking, setSelectedBooking] = useState<SelectedBooking | null>(null);

  const handleConfirm = (booking: SelectedBooking) => {
    setSelectedBooking(booking);
    setPage('confirm');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-800 to-black text-white">
      {page === 'home' && (
        <div className="relative">
          {/* Hero Section */}
          <div className="relative h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                src={heroBg}
                alt="Free Fire Background"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Flame className="w-12 h-12 text-orange-500" />
                <h1
                  className="text-6xl md:text-8xl bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 bg-clip-text text-transparent"
                  style={{ fontFamily: "'Black Ops One', cursive", letterSpacing: '0.05em', textShadow: '0 0 40px rgba(249,115,22,0.4)' }}
                >
                  FREE FIRE
                </h1>
                <Flame className="w-12 h-12 text-orange-500" />
              </div>
              <h2 className="text-3xl md:text-5xl mb-4 text-orange-400" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                Tournament Room Matches
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 mb-12">
                Book your custom room match now! Choose your team size and battle rules.
              </p>

              <button
                onClick={() => setPage('booking')}
                className="group relative px-12 py-5 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white text-2xl rounded-lg shadow-2xl shadow-orange-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center gap-3">
                  <Trophy className="w-8 h-8" />
                  BOOK NOW
                  <Trophy className="w-8 h-8" />
                </span>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
                <div className="bg-zinc-800/50 backdrop-blur-sm p-6 rounded-lg border border-orange-500/20">
                  <Users className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                  <h3 className="text-xl mb-2">Multiple Team Sizes</h3>
                  <p className="text-gray-400">From 1v1 to 6v6 matches</p>
                </div>
                <div className="bg-zinc-800/50 backdrop-blur-sm p-6 rounded-lg border border-orange-500/20">
                  <Shield className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                  <h3 className="text-xl mb-2">Custom Rules</h3>
                  <p className="text-gray-400">Play with or without rules</p>
                </div>
                <div className="bg-zinc-800/50 backdrop-blur-sm p-6 rounded-lg border border-orange-500/20">
                  <Target className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                  <h3 className="text-xl mb-2">Instant Booking</h3>
                  <p className="text-gray-400">Reserve your room instantly</p>
                </div>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="relative py-20 px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl mb-6 text-orange-400">
                    <Swords className="inline w-10 h-10 mr-3" />
                    Join The Battle
                  </h2>
                  <p className="text-xl text-gray-300 mb-4">
                    🔥Ready to Booyah?🔥{' '}
                    Join the ultimate Free Fire Tournament and prove your skills on the battlefield!
                    Easy booking, fair matches, and exciting rewards await you.
                    Squad up, drop in, and fight for glory — your victory starts here!
                    🎮 Book your slot now and let the battle begin!!!
                  </p>
                  <p className="text-lg text-gray-400">
                    If any doubt about booking for matches{' '}
                    Kindly contact the admin :)
                    Admin : Santhosh Kumar
                  </p>
                  <p className="text-lg text-gray-400">
                    Phone : 9884125476
                  </p>
                </div>
                <div className="rounded-lg overflow-hidden shadow-2xl border border-orange-500/20">
                  <ImageWithFallback
                    src="https://m.media-amazon.com/images/M/MV5BMTI3MTE3ZGQtNWJmMi00MTAzLWI2MzYtZTFiMDRkMzU0ZjE0XkEyXkFqcGc@._V1_.jpg"
                    alt="Free Fire Character"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {page === 'booking' && (
        <div className="min-h-screen py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <button
              onClick={() => setPage('home')}
              className="mb-8 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              ← Back to Home
            </button>

            <div className="text-center mb-12">
              <h1 className="text-5xl mb-4 text-orange-400" style={{ fontFamily: "'Black Ops One', cursive" }}>
                <Trophy className="inline w-12 h-12 mr-3" />
                Book Your Match
              </h1>
              <p className="text-xl text-gray-300">
                Select your team size and choose your battle mode
              </p>
            </div>

            <BookingTable onConfirm={handleConfirm} />
          </div>
        </div>
      )}

      {page === 'confirm' && selectedBooking && (
        <ConfirmBookingPage
          booking={selectedBooking}
          onBack={() => setPage('booking')}
          onHome={() => setPage('home')}
        />
      )}
    </div>
  );
}
