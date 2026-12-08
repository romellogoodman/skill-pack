from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from linkshelf.db import get_session
from linkshelf.models import Link, LinkCreate

router = APIRouter()


@router.post("", status_code=201)
def create_link(payload: LinkCreate, session: Session = Depends(get_session)) -> Link:
    link = Link.model_validate(payload)
    link.tags = ",".join(sorted({t.strip().lower() for t in link.tags.split(",") if t.strip()}))
    session.add(link)
    session.commit()
    session.refresh(link)
    return link


@router.get("")
def list_links(tag: str | None = None, session: Session = Depends(get_session)) -> list[Link]:
    links = session.exec(select(Link).order_by(Link.created_at.desc())).all()
    if tag:
        links = [link for link in links if tag.lower() in link.tags.split(",")]
    return list(links)


@router.delete("/{link_id}", status_code=204)
def delete_link(link_id: int, session: Session = Depends(get_session)) -> None:
    link = session.get(Link, link_id)
    if link is None:
        raise HTTPException(status_code=404, detail="link not found")
    session.delete(link)
    session.commit()
