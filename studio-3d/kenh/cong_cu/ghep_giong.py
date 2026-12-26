import re,json,base64,sys
s=open('dl/donki-lle-voice-multi/package/voice.js').read();d=json.loads(s[s.index('{'):s.rindex('}')+1])
for n,f in d['files'].items():
    b=b''.join(base64.b64decode(re.search(r'"([A-Za-z0-9+/=]+)"',open(re.sub(r'@3sln/([^@]+)@0.1.1/',r'dl/\1/package/',p)).read()).group(1)) for p in f['parts'])
    assert len(b)==f['size'],n;open('model/'+n,'wb').write(b)
