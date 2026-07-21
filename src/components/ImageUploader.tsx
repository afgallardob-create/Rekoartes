import { useRef, useState, type DragEvent } from "react";
import { ImagePlus, Star, Trash2 } from "lucide-react";
import { fileToOptimizedDataUrl } from "../lib/image";

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
}

export function ImageUploader({ images, onChange }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) return;

    setIsProcessing(true);
    try {
      const dataUrls = await Promise.all(files.map(fileToOptimizedDataUrl));
      onChange([...images, ...dataUrls]);
    } finally {
      setIsProcessing(false);
    }
  }

  function removeAt(index: number) {
    onChange(images.filter((_, i) => i !== index));
  }

  function makeCover(index: number) {
    if (index === 0) return;
    const next = [...images];
    const [chosen] = next.splice(index, 1);
    next.unshift(chosen);
    onChange(next);
  }

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e: DragEvent) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e: DragEvent) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${
          isDragging ? "border-neutral-900 bg-neutral-50" : "border-neutral-300 hover:border-neutral-500"
        }`}
      >
        <ImagePlus size={22} className="text-neutral-500" strokeWidth={1.5} />
        <p className="text-sm text-neutral-600">
          {isProcessing ? "Procesando imágenes…" : "Arrastra imágenes aquí o haz clic para seleccionar"}
        </p>
        <p className="text-xs text-neutral-400">PNG, JPG o WEBP</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((src, index) => (
            <div key={index} className="group relative aspect-square overflow-hidden rounded-lg border border-neutral-200">
              <img src={src} alt={`Imagen ${index + 1}`} className="h-full w-full object-cover" />
              {index === 0 && (
                <span className="absolute left-1 top-1 rounded-full bg-neutral-900 px-1.5 py-0.5 text-[10px] font-medium text-white">
                  Portada
                </span>
              )}
              <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/50 opacity-0 transition group-hover:opacity-100">
                {index !== 0 && (
                  <button
                    type="button"
                    onClick={() => makeCover(index)}
                    title="Usar como portada"
                    className="rounded-full bg-white p-1.5 text-neutral-900 hover:bg-neutral-200"
                  >
                    <Star size={13} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => removeAt(index)}
                  title="Eliminar"
                  className="rounded-full bg-white p-1.5 text-neutral-900 hover:bg-neutral-200"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
