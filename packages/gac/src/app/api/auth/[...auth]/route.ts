import request from 'gac/src/services/request';
import { NextResponse } from 'next/server';

export async function GET() {
  const data = await request({
    path: 'auth/token',
    method: 'POST',
    data: {
      grant_type: 'password',
      client_id: process.env.CLIENT_ID,
      client_secret: process.env.CLIENT_SECRET,
      username: process.env.EMAIL,
      password: process.env.PASSWORD,
    },
    requestType: 'form-data',
    responseType: 'json',
    noAuth: true,
    responseCallback: (a) => a.data,
  });

  return NextResponse.json(data);
}
