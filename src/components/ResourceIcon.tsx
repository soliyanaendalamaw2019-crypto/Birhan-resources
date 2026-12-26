import {
  Atom,
  Award,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Compass,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Languages,
  Layers,
  Library,
  Microscope,
  Send,
} from 'lucide-react';
import { ResourceIconKey } from '../types';

interface ResourceIconProps {
  name: ResourceIconKey;
  className?: string;
}

export function ResourceIcon({ name, className = 'w-5 h-5' }: ResourceIconProps) {
  switch (name) {
    case 'book-open':
      return <BookOpen className={className} />;
    case 'graduation-cap':
      return <GraduationCap className={className} />;
    case 'file-text':
      return <FileText className={className} />;
    case 'clipboard-check':
      return <ClipboardCheck className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'atom':
      return <Atom className={className} />;
    case 'flask-conical':
      return <FlaskConical className={className} />;
    case 'microscope':
      return <Microscope className={className} />;
    case 'languages':
      return <Languages className={className} />;
    case 'library':
      return <Library className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'send':
      return <Send className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'layers':
      return <Layers className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}
