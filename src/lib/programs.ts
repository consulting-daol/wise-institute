import { client } from './contentful';
import { DEFAULT_PROGRAMS, type Program } from './programsData';

export * from './programsData';

export async function getPrograms(): Promise<Program[]> {
  try {
    const response = await client.getEntries({
      content_type: 'programsSettings',
      limit: 1,
    });

    if (response.items.length === 0) {
      return DEFAULT_PROGRAMS;
    }

    const item = response.items[0];
    const fields = item.fields as Record<string, unknown>;
    const programsField = fields.programs as unknown;

    // The field can be either:
    // - localized: { 'en-US': Program[] }
    // - non-localized: Program[]
    // Also, some APIs may serialize arrays as object-like values.
    let programs: Program[] | undefined;
    if (Array.isArray(programsField)) {
      programs = programsField as Program[];
    } else if (programsField && typeof programsField === 'object') {
      const maybeLocalized = (programsField as Record<string, unknown>)['en-US'];
      if (Array.isArray(maybeLocalized)) {
        programs = maybeLocalized as Program[];
      } else {
        // Attempt to recover if stored as object with numeric keys
        const values = Object.values(programsField as Record<string, unknown>).filter(Boolean);
        if (values.length && values.every((v) => typeof v === 'object' && v !== null)) {
          programs = values as Program[];
        }
      }
    }

    if (!Array.isArray(programs) || programs.length === 0) return DEFAULT_PROGRAMS;

    return programs.filter((p) => p.isVisible !== false);
  } catch {
    return DEFAULT_PROGRAMS;
  }
}
