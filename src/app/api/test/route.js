

export async function GET() {
  return Response.json({
    message: "API working through Nginx",
    time: new Date()
  });
}



