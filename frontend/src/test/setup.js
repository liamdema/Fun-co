// Aggiunge i matcher per il DOM (toBeInTheDocument, ...) e pulisce il DOM dopo ogni test
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => cleanup());
