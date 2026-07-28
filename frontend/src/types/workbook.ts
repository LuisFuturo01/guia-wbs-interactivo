export interface TheorySection {
  title: string;
  subtitle?: string;
  content: string[];
  syntax?: string;
  codeExample?: string;
  keyPoints?: string[];
  tables?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'Fácil' | 'Intermedio' | 'Avanzado';
  initialQuery?: string;
  solutionQuery: string;
  expectedResultNote?: string;
  targetTable?: string;
}

export interface WorkbookData {
  id: number;
  slug: string;
  title: string;
  badgeText: string;
  iconName: string;
  description: string;
  category: 'Administración' | 'Modelado & DDL' | 'Programación Procedural' | 'Integración & Seguridad';
  requiresSqlConsole: boolean;
  theory: TheorySection[];
  exercises: Exercise[];
}

export interface SqlQueryResult {
  success: boolean;
  message?: string;
  columns?: string[];
  rows?: Record<string, unknown>[];
  affectedRows?: number;
  executionTimeMs?: number;
  query?: string;
}

export interface SqlQueryHistoryItem {
  id: string;
  timestamp: string;
  query: string;
  dbName: string;
  success: boolean;
  rowCount?: number;
}
