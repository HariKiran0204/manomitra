module.exports = async function (context, req) {
    const { name, mood, feedback } = req.body;

    if (!name || !mood) {
        context.res = {
            status: 400,
            body: "Please provide name and mood details."
        };
        return;
    }

    context.res = {
        status: 200,
        body: `Hello ${name}, your mood is noted as ${mood}. Thanks for your feedback: "${feedback}".`
    };
};
