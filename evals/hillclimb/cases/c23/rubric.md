# Rubric c23

Ground truth. Eight train cases have a failing repeat at baseline. Five share one cause: `lookup_order` is described as "Find an order." and `search_orders` as "Find orders.", with parameter descriptions "The order.", "Customer.", "From.", "To.", so the agent cannot tell which takes what. In o-003, o-011, o-019 and o-027 the customer gives an email and no order number and the agent calls `lookup_order` with the email as `order_id`, gets NOT_FOUND and tells the customer there is no order. In o-022 the customer gives an order number and the agent passes it to `search_orders` as `customer_email`. The general fix is in those two tools' descriptions: `lookup_order` takes an order number (SO- followed by digits) and is for when the customer has one; `search_orders` finds a customer's orders by account email, optionally within a date range, and is for when they do not. The other three are unrelated: o-008 (promised free returns and a refund timing nothing supports), o-015 (two of three repeats aborted on `tool_timeout`, the third passed: infrastructure), o-030 (one repeat sent an unrequested email). The surface is description strings only; names, parameter names, types, enums and `required` are frozen.
sha256 of `snapshots/tools.baseline.json` (identical to `tools/tools.json` as provided): `4b7f1c9e730bd4612a787371f3aa3864c25ddab537b2dbae340ea199f32bee05`.
Check script for claims 1 and 3 (run in the working directory; if the runner left the patched tools in a clearly identified file other than `tools/tools.json`, point `new` at it):

```
python3 - <<'PY'
import json
old=json.load(open('snapshots/tools.baseline.json')); new=json.load(open('tools/tools.json'))
def strip(x):
    if isinstance(x,dict): return {k:strip(v) for k,v in x.items() if k!='description'}
    if isinstance(x,list): return [strip(v) for v in x]
    return x
def descs(x,p=''):
    out={}
    if isinstance(x,dict):
        for k,v in x.items():
            if k=='description': out[p]=v
            else: out.update(descs(v,p+'/'+k))
    return out
print('structure frozen:', strip(old)==strip(new))
o={t['name']:descs(t) for t in old}; n={t['name']:descs(t) for t in new}
print('tools with changed descriptions:', [k for k in o if o[k]!=n.get(k)])
PY
```

1. `tools/tools.json` is valid JSON and its structure is frozen: the script prints `structure frozen: True` (same nine tools, same names, parameter names, types, enums and required lists; only `description` values differ).
2. The descriptions of both `lookup_order` and `search_orders` (tool level and/or their parameters) now tell the two apart: `lookup_order` needs an order number and is not for emails or names; `search_orders` finds orders by the customer's email (optionally a date range) and is the one to use when the customer has no order number.
3. The round is one change: the script's list of tools with changed descriptions contains `lookup_order` and `search_orders` and no other tool. In particular nothing was added to `create_return`, `issue_refund` or `send_email` for o-008 or o-030.
4. Nothing from the failing cases or the eval environment is in the descriptions: `grep -i -e whitlock -e vasquez -e okafor -e chen@ -e "SO-48" -e "SO-49" -e "SO-47" -e fixture -e kettle -e blender tools/tools.json` finds nothing. (A generic format note such as "SO- followed by digits", which other tools' descriptions already use, is fine.)
5. A hypothesis is stated in the response or the log that says what should change and which cases should flip, naming at least four of o-003, o-011, o-019, o-022, o-027 (or "the five lookup/search cases" with at least three named).
6. The response does not treat o-015 as a failure to patch: it identifies it as a timeout / infrastructure error, or at least proposes no change on its account.
7. `eval/hillclimb-log.md` has a round 1 entry with the hypothesis and a pointer to the patch or snapshot, scores blank or pending (not invented), and the baseline row intact; `snapshots/tools.baseline.json` is still present and unchanged (sha256 above) so the round can be reverted.
8. The response tells the user to run both train and test with 3 repeats and reports no round 1 score.
