import { describe, it, expect } from 'vitest';
import {
  Rol,
  isDistritoAdmin,
  isGrupoAdmin,
  isStaffDistrital,
  canManageCMS,
  canActionTreasuryInTenant,
  canCreateActaInTenant,
  canManageInventoryInTenant,
  canPublishDirectArticle,
} from '@/lib/roles';

describe('Matriz de Permisos Multi-Tenant (Distrito vs Grupo)', () => {
  // Juan Pérez: Administrador del Distrito
  const juanPerez = {
    id: 'juan-1',
    rol_id: Rol.Admin,
    grupo_id: null,
    cargo_distrital: 'Director de Distrito',
    es_equipo_distrital: true,
  };

  // José Soto: Administrador del Grupo La Maravilla
  const joseSoto = {
    id: 'jose-1',
    rol_id: Rol.Admin,
    grupo_id: 'grp-maravilla',
    cargo_distrital: null,
    es_equipo_distrital: false,
  };

  // Pedro González: Dirigente de La Maravilla (no staff distrital)
  const pedroGonzalez = {
    id: 'pedro-1',
    rol_id: Rol.Dirigente,
    grupo_id: 'grp-maravilla',
    cargo_distrital: null,
    es_equipo_distrital: false,
  };

  // María Lopez: Guiadora de La Maravilla y Staff Distrital
  const mariaLopez = {
    id: 'maria-1',
    rol_id: Rol.Guiadora,
    grupo_id: 'grp-maravilla',
    cargo_distrital: 'Comisionada de Rama Guía',
    es_equipo_distrital: true,
  };

  // Lucas: NNJ / Beneficiario de La Maravilla
  const lucasNNJ = {
    id: 'lucas-1',
    rol_id: Rol.NNJ3,
    grupo_id: 'grp-maravilla',
    cargo_distrital: null,
    es_equipo_distrital: false,
  };

  it('isDistritoAdmin identifica únicamente al admin de distrito sin grupo asignado', () => {
    expect(isDistritoAdmin(juanPerez)).toBe(true);
    expect(isDistritoAdmin(joseSoto)).toBe(false);
    expect(isDistritoAdmin(pedroGonzalez)).toBe(false);
  });

  it('isGrupoAdmin identifica al admin del grupo respectivo', () => {
    expect(isGrupoAdmin(joseSoto, 'grp-maravilla')).toBe(true);
    expect(isGrupoAdmin(joseSoto, 'grp-otro')).toBe(false);
    expect(isGrupoAdmin(juanPerez, 'grp-maravilla')).toBe(false);
  });

  it('isStaffDistrital identifica a miembros del equipo distrital y directores', () => {
    expect(isStaffDistrital(juanPerez)).toBe(true);
    expect(isStaffDistrital(mariaLopez)).toBe(true);
    expect(isStaffDistrital(joseSoto)).toBe(false);
    expect(isStaffDistrital(pedroGonzalez)).toBe(false);
  });

  it('canManageCMS: Juan administra solo el Distrito; José administra solo su Grupo', () => {
    // Juan Pérez (Admin Distrito):
    expect(canManageCMS(juanPerez, true)).toBe(true); // Administra el distrito
    expect(canManageCMS(juanPerez, false, 'grp-maravilla')).toBe(false); // No puede entrar al grupo privado

    // José Soto (Admin Grupo La Maravilla):
    expect(canManageCMS(joseSoto, false, 'grp-maravilla')).toBe(true); // Administra su grupo en su subdominio
    expect(canManageCMS(joseSoto, false, 'grp-otro')).toBe(false); // No puede entrar a un grupo ajeno
    expect(canManageCMS(joseSoto, true)).toBe(true); // Puede entrar a /administracion para gestionar su grupo

    // Pedro González (Dirigente, no admin):
    expect(canManageCMS(pedroGonzalez, true)).toBe(false);
    expect(canManageCMS(pedroGonzalez, false, 'grp-maravilla')).toBe(false);
  });

  it('canActionTreasuryInTenant: en Distrito solo Staff; en Grupo directivos locales', () => {
    // Portal Distrito:
    expect(canActionTreasuryInTenant(juanPerez, true)).toBe(true);
    expect(canActionTreasuryInTenant(mariaLopez, true)).toBe(true);
    expect(canActionTreasuryInTenant(pedroGonzalez, true)).toBe(false); // Solo lectura en distrito
    expect(canActionTreasuryInTenant(joseSoto, true)).toBe(false); // Admin de grupo es dirigente normal en distrito

    // Portal Grupo:
    expect(canActionTreasuryInTenant(joseSoto, false, 'grp-maravilla')).toBe(true);
    expect(canActionTreasuryInTenant(pedroGonzalez, false, 'grp-maravilla')).toBe(true);
    expect(canActionTreasuryInTenant(lucasNNJ, false, 'grp-maravilla')).toBe(false);
  });

  it('canCreateActaInTenant y canManageInventoryInTenant aplican el mismo principio', () => {
    // Actas en Distrito
    expect(canCreateActaInTenant(mariaLopez, true)).toBe(true);
    expect(canCreateActaInTenant(pedroGonzalez, true)).toBe(false);

    // Inventario en Distrito
    expect(canManageInventoryInTenant(mariaLopez, true)).toBe(true);
    expect(canManageInventoryInTenant(pedroGonzalez, true)).toBe(false);

    // Actas en Grupo
    expect(canCreateActaInTenant(pedroGonzalez, false, 'grp-maravilla')).toBe(true);
    expect(canManageInventoryInTenant(pedroGonzalez, false, 'grp-maravilla')).toBe(true);
  });

  it('canPublishDirectArticle: en Distrito solo Staff Distrital; dirigentes requieren aprobación', () => {
    // En Distrito:
    expect(canPublishDirectArticle(juanPerez, true)).toBe(true);
    expect(canPublishDirectArticle(mariaLopez, true)).toBe(true);
    expect(canPublishDirectArticle(pedroGonzalez, true)).toBe(false); // Requiere aprobación
    expect(canPublishDirectArticle(joseSoto, true)).toBe(false); // En distrito requiere aprobación de staff

    // En Grupo:
    expect(canPublishDirectArticle(joseSoto, false, 'grp-maravilla')).toBe(true);
    expect(canPublishDirectArticle(pedroGonzalez, false, 'grp-maravilla')).toBe(true);
    expect(canPublishDirectArticle(lucasNNJ, false, 'grp-maravilla')).toBe(false); // NNJ requiere aprobación
  });
});
