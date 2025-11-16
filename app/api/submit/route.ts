import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json();

    if (!formData.nombre || !formData.whatsapp) {
      return NextResponse.json(
        { ok: false, error: 'Nombre y WhatsApp son requeridos' },
        { status: 400 }
      );
    }

    if (!formData.productType) {
      return NextResponse.json(
        { ok: false, error: 'Tipo de producto es requerido' },
        { status: 400 }
      );
    }

    const gasWebappUrl = process.env.GAS_WEBAPP_URL;

    if (!gasWebappUrl) {
      console.error('GAS_WEBAPP_URL is not configured');
      return NextResponse.json(
        { ok: false, error: 'Configuración del servidor incompleta' },
        { status: 500 }
      );
    }

    const gasResponse = await fetch(gasWebappUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!gasResponse.ok) {
      console.error('GAS webhook returned error:', gasResponse.status);
      return NextResponse.json(
        { ok: false, error: 'Error al procesar la solicitud' },
        { status: 500 }
      );
    }

    const gasData = await gasResponse.json();

    if (gasData.ok) {
      return NextResponse.json({ ok: true });
    } else {
      return NextResponse.json(
        { ok: false, error: gasData.error || 'Error desconocido' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in submit API:', error);
    return NextResponse.json(
      { ok: false, error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
