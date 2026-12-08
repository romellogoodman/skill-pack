def test_create_and_list(client):
    res = client.post("/links", json={"url": "https://example.org", "title": "Example", "tags": "Ref, docs"})
    assert res.status_code == 201
    assert res.json()["tags"] == "docs,ref"

    res = client.get("/links", params={"tag": "docs"})
    assert [link["title"] for link in res.json()] == ["Example"]


def test_delete_missing_is_404(client):
    assert client.delete("/links/999").status_code == 404
