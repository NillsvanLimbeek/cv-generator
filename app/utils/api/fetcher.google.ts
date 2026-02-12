import { ofetch } from 'ofetch';

const BASE_URL = 'https://www.googleapis.com';
const BASE_TEMPLATE_ID = '16Is08gtjvHwSL1wHkRKHo7s2JjR_aAmIG177C-Wh2NI';

interface GoogleDriveCopyResonse {
  kind: 'drive#file';
  id: string;
  name: string;
  mimeType: 'application/vnd.google-apps.document';
}

export async function copyTemplateAndRename(accessToken: string, title: string): Promise<GoogleDriveCopyResonse> {
  return await ofetch(`${BASE_URL}/drive/v3/files/${BASE_TEMPLATE_ID}/copy`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: title }),
  });
}

export async function updatePlaceholders(accessToken: string, documentId: string, data: Record<string, string>) {
  const replaceValues = Object.entries(data).map(([key, value]) => ({
    replaceAllText: {
      containsText: {
        text: `{{ ${key} }}`,
        matchCase: true,
      },
      replaceText: value,
    },
  }));

  await ofetch(`https://docs.googleapis.com/v1/documents/${documentId}:batchUpdate`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ replaceValues }),
  });
}
