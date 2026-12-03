import React from 'react';
import {
  UserIcon,
  FolderIcon,
  GlobeAltIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  CpuChipIcon,
  EnvelopeIcon,
  SparklesIcon,
  DocumentTextIcon,
  Squares2X2Icon,
} from './HeroIcons';

export function XpWindowsFlag({ size = 18 }) {
  return <Squares2X2Icon size={size} />;
}

export function XpIcon({ type, size = 20 }) {
  switch (type) {
    case 'computer':
      return <UserIcon size={size} />;
    case 'folder':
      return <FolderIcon size={size} />;
    case 'network':
      return <GlobeAltIcon size={size} />;
    case 'briefcase':
      return <BriefcaseIcon size={size} />;
    case 'education':
      return <AcademicCapIcon size={size} />;
    case 'skills':
      return <CpuChipIcon size={size} />;
    case 'mail':
      return <EnvelopeIcon size={size} />;
    case 'assistant':
      return <SparklesIcon size={size} />;
    case 'pdf':
      return <DocumentTextIcon size={size} />;
    default:
      return <Squares2X2Icon size={size} />;
  }
}
