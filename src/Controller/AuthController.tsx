export async function LoginIndex(req: Request): Promise<Response> {
    return Response.json({
        message: "Hello, world!",
        method: "GET",
    });
}

export async function getHelloWithName(req: Request & { params: { name: string } }): Promise<Response> {
    const { name } = req.params;
    return Response.json({
        message: `Hello, ${name}!`,
    });
}