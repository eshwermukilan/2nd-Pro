import { useState } from 'react';
import {
  Trophy, Shield, ShieldOff, Users, Phone, User,
  CheckCircle, ArrowLeft, Home, QrCode, IndianRupee
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SelectedBooking } from '../App';

interface Props {
  booking: SelectedBooking;
  onBack: () => void;
  onHome: () => void;
}

const ADMIN_UPI = '9884125476@gpay';
const ADMIN_NAME = 'Santhosh Kumar';
const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwK6uEAtbKZp-2s--HjR_3cqp7bEP-6EUo0T7Em7IHCKSevEKZhgmdeHiYqzEpD4s9OQw/exec";
const FEE_OPTIONS = [20, 30, 40, 50, 100, 200];
export function ConfirmBookingPage({ booking, onBack, onHome }: Props) {
  const [teamName, setTeamName] = useState('');
  const [leaderName, setLeaderName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedFee, setSelectedFee] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  /* Build UPI deep-link so the QR code opens GPay directly */
  const upiLink = selectedFee
    ? `upi://pay?pa=${ADMIN_UPI}&pn=${encodeURIComponent(ADMIN_NAME)}&am=${selectedFee}&cu=INR&tn=${encodeURIComponent('Free Fire Tournament')}`
    : `upi://pay?pa=${ADMIN_UPI}&pn=${encodeURIComponent(ADMIN_NAME)}&cu=INR&tn=${encodeURIComponent('Free Fire Tournament')}`;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!teamName.trim()) e.teamName = 'Team name is required';
    if (!leaderName.trim()) e.leaderName = "Leader's name is required";
    if (!/^[6-9]\d{9}$/.test(phone)) e.phone = 'Enter a valid 10-digit Indian mobile number';
    if (!selectedFee) e.fee = 'Please select a fee category';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const modeValue = `${booking.matchType} - ${booking.rulesMode === 'rules' ? 'With Rules' : 'No Rules'}`;

      const formData = new FormData();
      formData.append("teamName", teamName);
      formData.append("leaderName", leaderName);
      formData.append("phoneNumber", phone);
      formData.append("entryFee", String(selectedFee));
      formData.append("matchType", booking.matchType);
      formData.append("mode", modeValue);

      await fetch(SCRIPT_URL, {
        method: "POST",
        body: formData,
      });

      setSubmitted(true); // show success screen
    } catch (err) {
      alert("Failed to submit booking. Please try again.");
      console.error(err);
    }
  };

  /* ─── Success screen ─── */
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-2xl shadow-green-500/40 animate-bounce">
              <CheckCircle className="w-14 h-14 text-white" />
            </div>
          </div>

          <h2 className="text-4xl mb-3 text-green-400" style={{ fontFamily: "'Black Ops One', cursive" }}>
            BOOYAH! 🎉
          </h2>
          <p className="text-2xl text-white mb-2">Booking Confirmed!</p>
          <p className="text-gray-400 mb-8">
            Your tournament slot has been reserved. Good luck,{' '}
            <span className="text-orange-400">{teamName}</span>!
          </p>

          <div className="bg-zinc-900 border border-orange-500/20 rounded-xl p-6 text-left mb-8 space-y-3">
            {[
              ['Team Name', teamName],
              ['Team Leader', leaderName],
              ['Phone', phone],
              ['Match', booking.matchType],
              ['Mode', booking.rulesMode === 'rules' ? 'With Rules' : 'No Rules'],
              ['Fee Paid', `₹${selectedFee}`],
            ].map(([label, value], i, arr) => (
              <div
                key={label}
                className={`flex justify-between ${i < arr.length - 1 ? 'border-b border-zinc-800 pb-3' : ''}`}
              >
                <span className="text-gray-400">{label}</span>
                <span className={
                  label === 'Mode'
                    ? booking.rulesMode === 'rules' ? 'text-green-400' : 'text-red-400'
                    : label === 'Fee Paid' ? 'text-green-400'
                      : label === 'Match' ? 'text-orange-400'
                        : 'text-white'
                }>{value}</span>
              </div>
            ))}
          </div>

          <button
            onClick={onHome}
            className="flex items-center gap-2 mx-auto px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-orange-500/30"
          >
            <Home className="w-5 h-5" />
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  /* ─── Form ─── */
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Back */}
        <button
          onClick={onBack}
          className="mb-8 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Booking
        </button>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl mb-3 text-orange-400" style={{ fontFamily: "'Black Ops One', cursive" }}>
            Confirm Booking
          </h1>
          <p className="text-gray-400">Fill in your team details, choose a fee & scan to pay</p>
        </div>

        {/* Match summary badge */}
        <div className="flex items-center gap-4 mb-8 bg-zinc-900 border border-orange-500/30 rounded-xl p-4">
          <div
            className="w-14 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shrink-0"
            style={{ fontFamily: "'Black Ops One', cursive" }}
          >
            {booking.matchType}
          </div>
          <div className="text-left">
            <p className="text-white">{booking.matchType} &nbsp;•&nbsp; {booking.players} Players</p>
            <p className="text-sm flex items-center gap-1 mt-0.5">
              {booking.rulesMode === 'rules'
                ? <><Shield className="w-4 h-4 text-green-400" /><span className="text-green-400">With Rules</span></>
                : <><ShieldOff className="w-4 h-4 text-red-400" /><span className="text-red-400">No Rules</span></>}
            </p>
          </div>
          {selectedFee && (
            <div className="ml-auto text-right shrink-0">
              <p className="text-gray-400 text-xs">Selected Fee</p>
              <p className="text-2xl text-orange-400" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                ₹{selectedFee}
              </p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ── Team Details + Fee ── */}
          <div className="bg-zinc-900 border border-orange-500/20 rounded-xl p-6 space-y-5">
            <h2 className="text-xl text-orange-400 flex items-center gap-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
              <Users className="w-5 h-5" /> Team Details
            </h2>

            {/* Team Name */}
            <div>
              <label className="block text-gray-300 mb-1.5 text-sm">Team Name *</label>
              <input
                type="text"
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                placeholder="e.g. Phoenix Squad"
                className={`w-full bg-zinc-800 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition ${errors.teamName ? 'border-red-500' : 'border-zinc-700'}`}
              />
              {errors.teamName && <p className="text-red-400 text-xs mt-1">{errors.teamName}</p>}
            </div>

            {/* Leader Name */}
            <div>
              <label className="block text-gray-300 mb-1.5 text-sm flex items-center gap-1">
                <User className="w-4 h-4" /> Team Leader's Name *
              </label>
              <input
                type="text"
                value={leaderName}
                onChange={e => setLeaderName(e.target.value)}
                placeholder="e.g. Santhosh Kumar"
                className={`w-full bg-zinc-800 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition ${errors.leaderName ? 'border-red-500' : 'border-zinc-700'}`}
              />
              {errors.leaderName && <p className="text-red-400 text-xs mt-1">{errors.leaderName}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-300 mb-1.5 text-sm flex items-center gap-1">
                <Phone className="w-4 h-4" /> Leader's Phone Number *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="10-digit mobile number"
                className={`w-full bg-zinc-800 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition ${errors.phone ? 'border-red-500' : 'border-zinc-700'}`}
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* ── Fee Structure via Radio Buttons ── */}
            <div>
              <label className="block text-gray-300 mb-3 text-sm flex items-center gap-1">
                <IndianRupee className="w-4 h-4 text-orange-400" />
                Select Tournament Fee Category *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {FEE_OPTIONS.map((fee: number) => (
                  <label
                    key={fee}
                    className={`relative flex flex-col items-center justify-center cursor-pointer rounded-xl border-2 py-3 px-2 transition-all select-none ${selectedFee === fee
                      ? 'border-orange-500 bg-orange-500/15 shadow-lg shadow-orange-500/20'
                      : 'border-zinc-700 bg-zinc-800 hover:border-zinc-500'
                      }`}
                  >
                    <input
                      type="radio"
                      name="fee"
                      value={fee}
                      checked={selectedFee === fee}
                      onChange={() => setSelectedFee(fee)}
                      className="sr-only"
                    />
                    {/* Radio dot */}
                    <span className={`w-4 h-4 rounded-full border-2 mb-2 flex items-center justify-center shrink-0 transition-all ${selectedFee === fee ? 'border-orange-500' : 'border-zinc-500'
                      }`}>
                      {selectedFee === fee && (
                        <span className="w-2 h-2 rounded-full bg-orange-500 block" />
                      )}
                    </span>
                    <span
                      className={`text-xl ${selectedFee === fee ? 'text-orange-400' : 'text-white'}`}
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      ₹{fee}
                    </span>
                    {fee === 50 && <span className="text-xs text-yellow-400 mt-0.5">Popular</span>}
                    {fee === 100 && <span className="text-xs text-green-400 mt-0.5">Pro</span>}
                    {fee === 200 && <span className="text-xs text-purple-400 mt-0.5">Elite</span>}
                  </label>
                ))}
              </div>
              {errors.fee && <p className="text-red-400 text-xs mt-2">{errors.fee}</p>}
            </div>
          </div>

          {/* ── GPay QR Code ── */}
          <div className="bg-zinc-900 border border-orange-500/20 rounded-xl p-6">
            <h2 className="text-xl text-orange-400 flex items-center gap-2 mb-5" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
              <QrCode className="w-5 h-5" /> Pay via GPay — Admin QR
            </h2>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* QR Box */}
              <div className="shrink-0 bg-white p-2 rounded-2xl shadow-2xl shadow-orange-500/30 border-4 border-orange-500 w-[220px] h-[220px] flex items-center justify-center">
                <img
                  src="/qr.jpeg"
                  alt="Admin UPI QR"
                  className="w-full h-full object-cover rounded-xl"
                  style={{
                    imageRendering: "crisp-edges",
                  }}
                />
              </div>

              {/* Instructions */}
              <div className="flex-1 space-y-3 text-sm text-center sm:text-left">
                <p className="text-white">
                  Scan this QR with <span className="text-green-400">Google Pay</span> or any UPI app to pay the tournament fee.
                </p>
                <div className="bg-zinc-800 rounded-lg px-4 py-3 border border-zinc-700 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Pay To</span>
                    <span className="text-white">{ADMIN_NAME}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">UPI ID</span>
                    <span className="text-orange-300 text-xs">{ADMIN_UPI}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Amount</span>
                    <span className={selectedFee ? 'text-green-400' : 'text-gray-500'}>
                      {selectedFee ? `₹${selectedFee}` : 'Select a fee above'}
                    </span>
                  </div>
                </div>
                <p className="text-gray-500 text-xs">
                  After payment, click "Confirm Booking" below. The admin will verify and share your room ID & password.
                </p>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white text-xl rounded-xl shadow-2xl shadow-orange-500/40 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            <Trophy className="w-6 h-6" />
            Confirm Booking{selectedFee ? ` — ₹${selectedFee}` : ''}
          </button>
        </form>
      </div>
    </div>
  );
}