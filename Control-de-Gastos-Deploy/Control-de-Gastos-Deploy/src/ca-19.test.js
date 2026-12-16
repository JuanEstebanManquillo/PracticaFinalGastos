import { beforeEach, describe, expect, it } from 'vitest';
import { montarApp } from './pruebas/util.js';

describe('CA-19. Cambiar entre tema claro y tema oscuro', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('cambia a tema oscuro y permite volver al claro', () => {
    const contenedor = montarApp();
    const boton = contenedor.querySelector('[data-boton-tema]');

    expect(boton).not.toBeNull();
    expect(document.documentElement.dataset.tema).toBe('claro');
    expect(boton.textContent).toBe('Tema oscuro');

    boton.click();

    expect(document.documentElement.dataset.tema).toBe('oscuro');
    expect(boton.textContent).toBe('Tema claro');
    expect(boton.getAttribute('aria-pressed')).toBe('true');

    boton.click();

    expect(document.documentElement.dataset.tema).toBe('claro');
    expect(boton.textContent).toBe('Tema oscuro');
    expect(boton.getAttribute('aria-pressed')).toBe('false');
  });
});
