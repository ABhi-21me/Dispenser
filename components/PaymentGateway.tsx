
import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

interface PaymentGatewayProps {
  amount: number;
  onPay: () => void;
  onCancel: () => void;
}

const CheckoutForm: React.FC<{ amount: number; onSuccess: () => void; onCancel: () => void }> = ({ amount, onSuccess, onCancel }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (paymentMethod === 'upi') {
      // Simulate UPI/QR payment
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        onSuccess();
      }, 2000);
      return;
    }

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/payment-success`,
      },
      redirect: 'if_required',
    });

    if (error) {
      setErrorMessage(error.message || 'An error occurred');
      setIsProcessing(false);
    } else {
      setIsProcessing(false);
      onSuccess();
    }
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Payment Method Tabs */}
      <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
        <button
          type="button"
          onClick={() => setPaymentMethod('card')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${paymentMethod === 'card'
            ? 'bg-background-dark/80 border border-primary/40 text-primary shadow-[0_0_15px_rgba(32,211,238,0.1)]'
            : 'text-white/40 hover:text-white'
            }`}
        >
          <span className="flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">credit_card</span>
            Credit/Debit
          </span>
        </button>
        <button
          type="button"
          onClick={() => setPaymentMethod('upi')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${paymentMethod === 'upi'
            ? 'bg-background-dark/80 border border-primary/40 text-primary shadow-[0_0_15px_rgba(32,211,238,0.1)]'
            : 'text-white/40 hover:text-white'
            }`}
        >
          <span className="flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">qr_code_2</span>
            UPI / QR
          </span>
        </button>
      </div>

      {/* Payment Form Area - Scrollable for long forms */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pr-1">
        {paymentMethod === 'card' ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <PaymentElement />
          </form>
        ) : (
          <div className="flex flex-col items-center gap-4 py-4">
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Scan QR Code to Pay</p>
            <div className="bg-white p-4 rounded-2xl">
              <div className="w-48 h-48 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-xl">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=merchant@upi&pn=BrewPulse&am=${amount}&cu=USD"
                  alt="UPI QR Code"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-white mb-1">Amount: ${amount.toFixed(2)}</p>
              <p className="text-xs text-white/50">Scan with any UPI app</p>
            </div>
          </div>
        )}
      </div>

      {errorMessage && (
        <div className="p-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
          {errorMessage}
        </div>
      )}

      {/* Action Buttons - Fixed at Bottom */}
      <div className="flex gap-2 mt-auto">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!stripe || isProcessing}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${isProcessing || (!stripe && paymentMethod === 'card')
            ? 'bg-white/10 text-white/40 cursor-not-allowed'
            : 'bg-primary text-background-dark shadow-[0_0_30px_rgba(32,211,238,0.3)] hover:shadow-[0_0_50px_rgba(32,211,238,0.5)]'
            }`}
        >
          {isProcessing ? (
            <>
              <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
              <span>Processing...</span>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-sm">lock</span>
              <span>Pay ${amount.toFixed(2)}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const PaymentGateway: React.FC<PaymentGatewayProps> = ({ amount, onPay, onCancel }) => {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:3001/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
        } else {
          setError('Failed to initialize payment');
        }
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to connect to payment server');
        setLoading(false);
      });
  }, [amount]);

  const appearance = {
    theme: 'night' as const,
    variables: {
      colorPrimary: '#20d3ee',
      colorBackground: '#020617',
      colorText: '#ffffff',
      colorDanger: '#ef4444',
      fontFamily: 'Space Grotesk, sans-serif',
      borderRadius: '12px',
    },
  };

  return (
    <div className="flex flex-col justify-center w-full h-full max-w-5xl mx-auto py-2">
      {/* Top Navbar */}
      <div className="w-full flex justify-between items-center mb-2 px-2">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-2xl">water_drop</span>
          <span className="text-lg font-bold tracking-tight">BrewPulse</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Secure Payment</span>
        </div>
      </div>

      {/* Main Payment Container - Spans more area for better ratio */}
      <div className="glass-card rounded-2xl overflow-hidden border border-white/10 bg-background-dark/40 flex flex-col" style={{ height: 'calc(100vh - 160px)' }}>
        {/* Header Section */}
        <div className="px-4 py-3 flex justify-between items-start border-b border-white/5 flex-shrink-0">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <div className="bg-primary/20 p-1 rounded-full">
                <span className="material-symbols-outlined text-primary text-lg">verified</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight">Secure Payment</h1>
            </div>
            <p className="text-white/40 text-xs font-medium ml-10">Powered by Stripe</p>
          </div>
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
        </div>

        {/* Payment Amount Display */}
        <div className="px-4 py-3 bg-primary/5 border-b border-white/5 flex-shrink-0">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-0.5">Total Amount</p>
              <p className="text-2xl font-black text-primary">${amount.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold text-green-500 uppercase">Secure</span>
            </div>
          </div>
        </div>

        {/* Payment Form - Flexible Height with Internal Scroll */}
        <div className="px-4 py-4 flex-1 flex flex-col overflow-hidden">
          {loading && (
            <div className="flex flex-col items-center justify-center h-full">
              <span className="material-symbols-outlined text-primary text-4xl animate-spin mb-3">progress_activity</span>
              <p className="text-white/60 text-xs">Initializing payment...</p>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs">
              {error}
            </div>
          )}

          {clientSecret && !loading && (
            <Elements stripe={stripePromise} options={{ clientSecret, appearance }}>
              <CheckoutForm amount={amount} onSuccess={onPay} onCancel={onCancel} />
            </Elements>
          )}
        </div>

        {/* Footer Encryption Bar */}
        <div className="px-4 py-2 bg-white/5 border-t border-white/5 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-lg">lock</span>
            <span className="text-[9px] font-bold text-white/50 tracking-widest uppercase">SSL Encrypted</span>
          </div>
          <div className="size-1.5 bg-green-500 rounded-full shadow-[0_0_8px_#22c55e]"></div>
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;
