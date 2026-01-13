
import React, { useRef, useState, useCallback } from 'react';
import { Camera, ShieldCheck, Upload, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { analyzeIdentityDocument } from '../services/geminiService';
import { VerificationStatus } from '../types';

interface VerificationProps {
  onStatusUpdate: (status: VerificationStatus) => void;
  onNavigate: (page: string) => void;
}

const Verification: React.FC<VerificationProps> = ({ onStatusUpdate, onNavigate }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Info, 2: Camera, 3: Processing/Result
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setStep(2);
      }
    } catch (err) {
      alert("Erro ao acessar a câmera. Certifique-se de dar permissão.");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        
        // Stop camera
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        
        handleVerification(dataUrl);
      }
    }
  };

  const handleVerification = async (image: string) => {
    setStep(3);
    setIsProcessing(true);
    
    const analysis = await analyzeIdentityDocument(image);
    
    setIsProcessing(false);
    if (analysis.isValid) {
      setResult({ success: true, message: `Documento de ${analysis.name} verificado com sucesso!` });
      onStatusUpdate(VerificationStatus.VERIFIED);
    } else {
      setResult({ success: false, message: analysis.reason || "Não foi possível validar o documento. Tente novamente." });
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-amber-600 p-8 text-white text-center">
          <ShieldCheck size={48} className="mx-auto mb-4" />
          <h2 className="text-2xl font-bold">Verificação de Identidade</h2>
          <p className="text-amber-100 mt-2">Segurança para todos os membros da Liga Panificadora Moz</p>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-xl flex items-start">
                <AlertCircle className="text-blue-500 mr-3 mt-1 shrink-0" size={20} />
                <p className="text-sm text-blue-800">
                  Precisamos de uma foto nítida do seu <strong>Bilhete de Identidade (BI)</strong> ou <strong>DIRE</strong> para garantir que você é um profissional legítimo.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold mr-4">1</div>
                  <p className="text-gray-700">Prepare o seu documento original</p>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold mr-4">2</div>
                  <p className="text-gray-700">Encontre um lugar bem iluminado</p>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold mr-4">3</div>
                  <p className="text-gray-700">Tire uma foto frontal do documento</p>
                </div>
              </div>

              <button 
                onClick={startCamera}
                className="w-full bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-amber-700 transition-all flex items-center justify-center shadow-lg active:scale-95"
              >
                <Camera className="mr-2" /> Começar Agora
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-[4/3] bg-black rounded-2xl overflow-hidden mb-6 border-4 border-amber-600">
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 border-2 border-white/30 m-8 rounded-lg pointer-events-none">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-400"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-amber-400"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-amber-400"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-400"></div>
                </div>
              </div>
              <button 
                onClick={capturePhoto}
                className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center text-white shadow-xl hover:bg-amber-700 active:scale-90 transition-all"
              >
                <Camera size={32} />
              </button>
              <p className="mt-4 text-gray-500 text-sm">Posicione o BI dentro da moldura</p>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              {isProcessing ? (
                <div className="flex flex-col items-center">
                  <RefreshCw size={64} className="text-amber-600 animate-spin mb-6" />
                  <h3 className="text-xl font-bold text-gray-900">Analisando Documento</h3>
                  <p className="text-gray-500 mt-2">Nossa IA está verificando a autenticidade do seu documento moçambicano...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  {result?.success ? (
                    <>
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle2 size={48} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Verificado!</h3>
                      <p className="text-gray-600 mt-2 px-8">{result.message}</p>
                      <button 
                        onClick={() => onNavigate('home')}
                        className="mt-8 bg-gray-900 text-white px-10 py-3 rounded-xl font-bold hover:bg-black transition-colors"
                      >
                        Ir para o Painel
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6">
                        <AlertCircle size={48} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Falha na Verificação</h3>
                      <p className="text-gray-600 mt-2 px-8">{result?.message}</p>
                      <button 
                        onClick={() => setStep(1)}
                        className="mt-8 bg-amber-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-amber-700 transition-colors"
                      >
                        Tentar Novamente
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default Verification;
