"use client";

import { useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import {
  UploadCloud,
  FileText,
  ImageIcon,
  X,
  CheckCircle2,
} from "lucide-react";

interface UploadZoneProps {
  name: string;
  title: string;
  subtitle?: string;
  accept: string;
  required?: boolean;
  multiple?: boolean;
  maxFiles?: number;
}

export default function UploadZone({
  name,
  title,
  subtitle,
  accept,
  required = false,
  multiple = false,
  maxFiles = 1,
}: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const form = useFormContext();

  return (
    <div className="space-y-4">
      {/* Heading */}

      <div>
        <h4 className="text-[15px] font-medium text-slate-700">
          {title}

          {required && <span className="ml-1 text-red-500">*</span>}
        </h4>

        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>

      {/* Upload Area */}
      <Controller
        control={form.control}
        name={name}
        render={({ field, fieldState }) => {
          const files: File[] = field.value ?? [];

          const handleFiles = (selected: FileList | null) => {
            if (!selected) return;

            const selectedFiles = Array.from(selected).slice(0, maxFiles);

            field.onChange(selectedFiles);
          };

          const removeFile = (index: number) => {
            field.onChange(files.filter((_, i) => i !== index));
          };

          return (
            <>
              <div
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();

                  setDragging(false);

                  handleFiles(e.dataTransfer.files);
                }}
                className={`
          cursor-pointer

          rounded-3xl
          border-2
          border-dashed

          p-8

          text-center

          transition-all
          duration-300

          ${
            dragging
              ? "border-blue-500 bg-blue-50"
              : "border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/40"
          }
        `}
              >
                <input
                  ref={inputRef}
                  hidden
                  type="file"
                  accept={accept}
                  multiple={multiple}
                  onChange={(e) => handleFiles(e.target.files)}
                />

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
                  <UploadCloud size={26} className="text-blue-600" />
                </div>

                <h3 className="mt-5 text-base font-semibold text-slate-900">
                  Drag & Drop files
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  or{" "}
                  <span className="font-medium text-blue-600">
                    browse from your device
                  </span>
                </p>

                <p className="mt-4 text-xs text-slate-400">
                  {accept.replaceAll(",", " • ")}
                </p>
              </div>

              {/* Uploaded Files */}

              {files.length > 0 && (
                <div className="space-y-3">
                  {files.map((file, index) => {
                    const image = file.type.startsWith("image");

                    return (
                      <div
                        key={index}
                        className="
                  flex
                  items-center
                  justify-between

                  rounded-2xl

                  border
                  border-slate-200

                  bg-white

                  px-4
                  py-3

                  shadow-sm
                "
                      >
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-blue-50 p-2">
                            {image ? (
                              <ImageIcon size={18} className="text-blue-600" />
                            ) : (
                              <FileText size={18} className="text-blue-600" />
                            )}
                          </div>

                          <div>
                            <p className="text-sm font-medium text-slate-900">
                              {file.name}
                            </p>

                            <p className="text-xs text-slate-500">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={18} className="text-green-600" />

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile(index);
                            }}
                            className="
                      rounded-lg
                      p-2
                      transition
                      hover:bg-red-50
                    "
                          >
                            <X size={16} className="text-red-500" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {fieldState.error && (
                <p className="text-xs font-medium text-red-600">
                  {fieldState.error.message}
                </p>
              )}
            </>
          );
        }}
      />
    </div>
  );
}
