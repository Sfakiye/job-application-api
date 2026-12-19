jest.mock("../src/config/firebaseConfig", () => ({
    db: {
        collection: jest.fn(),
    },
}));

afterEach(() => {
    jest.clearAllMocks();
});