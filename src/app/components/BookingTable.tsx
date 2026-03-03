import { useState } from 'react';
import { Check, Shield, ShieldOff, X } from 'lucide-react';
import { SelectedBooking } from '../App';

interface BookingTableProps {
  onConfirm: (booking: SelectedBooking) => void;
}

interface Booking {
  matchType: string;
  rulesMode: 'rules' | 'no-rules';
  players: number;
}

export function BookingTable({ onConfirm }: BookingTableProps) {
  const [bookings, setBookings] = useState<Record<string, Booking>>({});
  const [activeSelection, setActiveSelection] = useState<string | null>(null);

  const matchTypes = [
    { type: '1v1', players: 2 },
    { type: '2v2', players: 4 },
    { type: '3v3', players: 6 },
    { type: '4v4', players: 8 },
    { type: '5v5', players: 10 },
    { type: '6v6', players: 12 },
  ];

  const handleSelection = (matchType: string, players: number, rulesMode: 'rules' | 'no-rules') => {
    const booking: Booking = { matchType, rulesMode, players };
    setBookings(prev => ({ ...prev, [matchType]: booking }));
    setActiveSelection(matchType);
  };

  const handleCancel = (matchType: string) => {
    setBookings(prev => {
      const next = { ...prev };
      delete next[matchType];
      return next;
    });
    if (activeSelection === matchType) setActiveSelection(null);
  };

  const currentBooking = activeSelection ? bookings[activeSelection] : null;

  return (
    <div className="space-y-8">
      {/* Table */}
      <div className="bg-zinc-900 rounded-xl overflow-hidden border border-orange-500/20 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-orange-600 to-red-600">
                <th className="px-6 py-4 text-left text-white">Match Type</th>
                <th className="px-6 py-4 text-center text-white">Total Players</th>
                <th className="px-6 py-4 text-center text-white">With Rules</th>
                <th className="px-6 py-4 text-center text-white">No Rules</th>
                <th className="px-6 py-4 text-center text-white">Status</th>
                <th className="px-6 py-4 text-center text-white">Cancel</th>
              </tr>
            </thead>
            <tbody>
              {matchTypes.map((match) => {
                const booking = bookings[match.type];
                const isSelected = booking !== undefined;

                return (
                  <tr
                    key={match.type}
                    className={`border-t border-zinc-800 transition-colors ${
                      isSelected ? 'bg-orange-500/10' : 'hover:bg-zinc-800/50'
                    }`}
                  >
                    {/* Match Type */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-lg" style={{ fontFamily: "'Black Ops One', cursive" }}>
                          {match.type}
                        </div>
                      </div>
                    </td>

                    {/* Players */}
                    <td className="px-6 py-5 text-center text-gray-300">
                      <span className="inline-block px-3 py-1 bg-zinc-800 rounded-full text-sm">
                        {match.players} Players
                      </span>
                    </td>

                    {/* With Rules */}
                    <td className="px-6 py-5 text-center">
                      <button
                        onClick={() => handleSelection(match.type, match.players, 'rules')}
                        className={`px-5 py-2.5 rounded-lg font-medium transition-all transform hover:scale-105 ${
                          booking?.rulesMode === 'rules'
                            ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/30'
                            : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
                        }`}
                      >
                        <Shield className="inline w-4 h-4 mr-1.5" />
                        {booking?.rulesMode === 'rules' ? 'Selected ✓' : 'Select'}
                      </button>
                    </td>

                    {/* No Rules */}
                    <td className="px-6 py-5 text-center">
                      <button
                        onClick={() => handleSelection(match.type, match.players, 'no-rules')}
                        className={`px-5 py-2.5 rounded-lg font-medium transition-all transform hover:scale-105 ${
                          booking?.rulesMode === 'no-rules'
                            ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg shadow-red-500/30'
                            : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
                        }`}
                      >
                        <ShieldOff className="inline w-4 h-4 mr-1.5" />
                        {booking?.rulesMode === 'no-rules' ? 'Selected ✓' : 'Select'}
                      </button>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-5 text-center">
                      {isSelected ? (
                        <div className="flex items-center justify-center gap-1.5 text-green-400">
                          <Check className="w-4 h-4" />
                          <span className="text-sm">Booked</span>
                        </div>
                      ) : (
                        <span className="text-zinc-600 text-sm">—</span>
                      )}
                    </td>

                    {/* Cancel */}
                    <td className="px-6 py-5 text-center">
                      {isSelected ? (
                        <button
                          onClick={() => handleCancel(match.type)}
                          className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-red-900/60 text-red-400 hover:text-red-300 border border-red-500/20 hover:border-red-500/50 transition-all flex items-center gap-1.5 mx-auto text-sm"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </button>
                      ) : (
                        <span className="text-zinc-600 text-sm">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary + Confirm */}
      {currentBooking && (
        <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-8 text-white shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl mb-1" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Current Selection</h3>
              <p className="text-lg opacity-90">
                Match: <span className="font-bold">{currentBooking.matchType}</span> &nbsp;|&nbsp;
                Mode: <span className="font-bold">
                  {currentBooking.rulesMode === 'rules' ? 'With Rules' : 'No Rules'}
                </span> &nbsp;|&nbsp;
                Players: <span className="font-bold">{currentBooking.players}</span>
              </p>
            </div>
            <button
              onClick={() => onConfirm(currentBooking)}
              className="px-8 py-4 bg-white text-orange-600 rounded-lg text-xl hover:bg-gray-100 transition-colors transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              <Check className="w-6 h-6" />
              Confirm Booking
            </button>
          </div>
        </div>
      )}

      {/* Rules Info */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-xl p-6 border border-green-500/20">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-green-500" />
            <h3 className="text-2xl text-green-400">With Rules</h3>
          </div>
          <ul className="space-y-2 text-gray-300">
            <li>• Competitive tournament settings</li>
            <li>• Banned weapons and items enforced</li>
            <li>• Fair play guidelines active</li>
            <li>• Referee monitoring available</li>
            <li>• Penalty system for violations</li>
          </ul>
        </div>
        <div className="bg-zinc-900 rounded-xl p-6 border border-red-500/20">
          <div className="flex items-center gap-3 mb-4">
            <ShieldOff className="w-8 h-8 text-red-500" />
            <h3 className="text-2xl text-red-400">No Rules</h3>
          </div>
          <ul className="space-y-2 text-gray-300">
            <li>• Unrestricted gameplay</li>
            <li>• All weapons and items allowed</li>
            <li>• Maximum chaos mode</li>
            <li>• No penalties or restrictions</li>
            <li>• Pure survival of the fittest</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
