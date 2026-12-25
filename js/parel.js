// Alleen in de parelversie: welke foto vooraan staat bij een dienst. Lichte sets die bij de parelkleuren passen.
{
  const EERSTE_FOTO = { gelnagels: 24, verlenging: 32, opvullen: 29, lak: 30, nailart: 23, reparatie: 45 };
  SOORTEN.forEach(x => {
    const n = EERSTE_FOTO[x.id];
    if (n) x.fotos = [n, ...x.fotos.filter(f => f !== n)].slice(0, x.fotos.length);
  });
}
