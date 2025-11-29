import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    // Point to the python script in the root folder
    const scriptPath = path.join(process.cwd(), 'sealion_chat.py');

    return new Promise((resolve) => {
      const pythonProcess = spawn('python', [scriptPath, message]);

      let dataString = '';
      let errorString = '';

      pythonProcess.stdout.on('data', (data) => {
        dataString += data.toString();
      });

      pythonProcess.stderr.on('data', (data) => {
        errorString += data.toString();
      });

      pythonProcess.on('close', (code) => {
        if (code !== 0) {
          console.error(`Python Script Error: ${errorString}`);
          resolve(NextResponse.json({ response: "System busy mostly, try again later lah." }));
        } else {
          resolve(NextResponse.json({ response: dataString.trim() }));
        }
      });
    });

  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}