class UrlPages {
  private root = '/'
  ROOT = `${this.root}`
  CREATE_CONFERENCE = `${this.root}create-conference`
  JOIN_CONFERENCE = `${this.root}join-conference`
  SETTINGS = `${this.root}settings`

  CONFERENCE_ROOM = (conference_id: string) => `${this.root}conference-room/${conference_id}`
}

export const URL_PAGES = new UrlPages()
