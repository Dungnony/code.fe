import React from 'react';

interface DatePickerProps {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  min?: string;
  max?: string;
  className?: string;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  label,
  value,
  onChange,
  disabled = false,
  required = false,
  min,
  max,
  className = '',
}) => {
  return (
    <div className={`mb-3 ${className}`.trim()}>
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </label>
      )}
      <input
        type="date"
        className="form-control"
        value={value}
        onChange={onChange}
        disabled={disabled}
        min={min}
        max={max}
      />
    </div>
  );
};
